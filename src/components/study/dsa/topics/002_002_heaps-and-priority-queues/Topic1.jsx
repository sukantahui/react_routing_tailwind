import React, { useEffect, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic1_files/topic1_questions";
import noteText from "./topic1_files/topic1_note.txt?raw";
import demoCode from "./topic1_files/heapify_mechanics_demo.c?raw";

const MAX_VISUAL_CAPACITY = 15; // 4 full levels (1 + 2 + 4 + 8) for crisp SVG layout

const PRESETS = [
  {
    id: "standard",
    label: "Standard Heap [10..25]",
    data: [10, 20, 15, 40, 50, 30, 25],
    hint: "Try pushing 8 (bubbles to root) or Pop-Min (extracts 10)",
  },
  {
    id: "climb",
    label: "Deep Climb [15..30]",
    data: [15, 25, 20, 35, 40, 30],
    hint: "Push 5 to watch a full 3-level Heapify-Up climb",
  },
  {
    id: "cascade",
    label: "Pop Cascade [5..40]",
    data: [5, 12, 18, 25, 30, 22, 40],
    hint: "Pop-Min extracts 5 and sifts 40 down to a leaf",
  },
  {
    id: "single",
    label: "Single Node [42]",
    data: [42],
    hint: "Pop-Min tests the size == 1 base case (no sift-down)",
  },
];

// Compute SVG node coordinates for 0-indexed Complete Binary Tree (up to 15 nodes)
function getTreeCoordinates(idx) {
  const depth = Math.floor(Math.log2(idx + 1));
  const levelStart = Math.pow(2, depth) - 1;
  const slotInLevel = idx - levelStart;
  const nodesInLevel = Math.pow(2, depth);
  const width = 680;
  const x = ((slotInLevel + 0.5) / nodesInLevel) * width;
  const y = 44 + depth * 74;
  return { x, y, depth };
}

function verifyMinHeap(arr) {
  for (let i = 0; i < arr.length; i++) {
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    if (left < arr.length && arr[i] > arr[left]) return false;
    if (right < arr.length && arr[i] > arr[right]) return false;
  }
  return true;
}

// Build complete step-by-step trace for Push + Heapify-Up
function buildPushTrace(initialHeap, value) {
  const arr = [...initialHeap];
  const steps = [];
  const insertIdx = arr.length;
  arr.push(value);

  steps.push({
    opType: "PUSH",
    phase: "APPEND",
    heap: [...arr],
    focusIdx: insertIdx,
    compareIdx: null,
    otherChildIdx: null,
    swappedPair: null,
    badgeText: `APPEND AT [${insertIdx}]`,
    badgeClass: "bg-sky-500/20 text-sky-300 border-sky-400/50",
    formula: `insert_idx = size = ${insertIdx}`,
    cLine: `heap->data[${insertIdx}] = ${value}; heap->size = ${arr.length};`,
    message: `Phase 1 (Shape): Placed ${value} at tail index [${insertIdx}] so the Complete Binary Tree stays gap-free.`,
    extracted: null,
    done: insertIdx === 0,
  });

  if (insertIdx === 0) {
    steps.push({
      opType: "PUSH",
      phase: "DONE",
      heap: [...arr],
      focusIdx: 0,
      compareIdx: null,
      otherChildIdx: null,
      swappedPair: null,
      badgeText: "ROOT READY",
      badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-400/50",
      formula: "idx == 0 (no parent)",
      cLine: "/* Single root element satisfies Min-Heap invariant */",
      message: `Heap was empty, so ${value} at index [0] immediately satisfies the Min-Heap invariant.`,
      extracted: null,
      done: true,
    });
    return steps;
  }

  let idx = insertIdx;
  while (idx > 0) {
    const parent = Math.floor((idx - 1) / 2);
    const shouldSwap = arr[idx] < arr[parent];

    steps.push({
      opType: "PUSH",
      phase: "COMPARE_UP",
      heap: [...arr],
      focusIdx: idx,
      compareIdx: parent,
      otherChildIdx: null,
      swappedPair: null,
      badgeText: shouldSwap ? "VIOLATION → SWAP" : "ORDER VALID → STOP",
      badgeClass: shouldSwap
        ? "bg-amber-500/20 text-amber-300 border-amber-400/50"
        : "bg-emerald-500/20 text-emerald-300 border-emerald-400/50",
      formula: `parent = (${idx} - 1) / 2 = ${parent}`,
      cLine: `if (data[${idx}] < data[${parent}]) // ${arr[idx]} < ${arr[parent]} is ${shouldSwap ? "TRUE" : "FALSE"}`,
      message: shouldSwap
        ? `Compare child[${idx}]=${arr[idx]} with parent[${parent}]=${arr[parent]}: ${arr[idx]} is smaller, so parent invariant is broken!`
        : `Compare child[${idx}]=${arr[idx]} with parent[${parent}]=${arr[parent]}: parent <= child holds. Stopping early!`,
      extracted: null,
      done: !shouldSwap,
    });

    if (!shouldSwap) {
      return steps;
    }

    const tmp = arr[idx];
    arr[idx] = arr[parent];
    arr[parent] = tmp;

    steps.push({
      opType: "PUSH",
      phase: "SWAP_UP",
      heap: [...arr],
      focusIdx: parent,
      compareIdx: idx,
      otherChildIdx: null,
      swappedPair: [parent, idx],
      badgeText: `SWAPPED [${idx}] ↔ [${parent}]`,
      badgeClass: "bg-cyan-500/20 text-cyan-300 border-cyan-400/50",
      formula: `idx ← parent (${parent})`,
      cLine: `swap(&data[${idx}], &data[${parent}]); idx = ${parent};`,
      message: `Swapped ${arr[parent]} up to index [${parent}] and pushed ${arr[idx]} down to index [${idx}].`,
      extracted: null,
      done: parent === 0,
    });

    idx = parent;
  }

  steps.push({
    opType: "PUSH",
    phase: "DONE",
    heap: [...arr],
    focusIdx: 0,
    compareIdx: null,
    otherChildIdx: null,
    swappedPair: null,
    badgeText: "REACHED ROOT [0]",
    badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-400/50",
    formula: "idx == 0 → Invariant Restored",
    cLine: "/* while (idx > 0) terminates at root index 0 */",
    message: `Value ${arr[0]} reached root index [0]. Both Shape and Min-Heap invariants are restored!`,
    extracted: null,
    done: true,
  });

  return steps;
}

// Build complete step-by-step trace for Pop-Min + Heapify-Down
function buildPopMinTrace(initialHeap) {
  if (initialHeap.length === 0) return [];
  const arr = [...initialHeap];
  const steps = [];
  const minVal = arr[0];

  steps.push({
    opType: "POP",
    phase: "PEEK_ROOT",
    heap: [...arr],
    focusIdx: 0,
    compareIdx: arr.length > 1 ? arr.length - 1 : null,
    otherChildIdx: null,
    swappedPair: null,
    badgeText: `EXTRACT MIN = ${minVal}`,
    badgeClass: "bg-rose-500/20 text-rose-300 border-rose-400/50",
    formula: `min_val = heap[0] = ${minVal}`,
    cLine: `int min_val = heap->data[0]; // ${minVal}`,
    message:
      arr.length === 1
        ? `Identified global minimum ${minVal} at root [0]. Heap has only 1 element.`
        : `Identified global minimum ${minVal} at root [0]. Preparing to promote last leaf [${arr.length - 1}] = ${arr[arr.length - 1]}.`,
    extracted: minVal,
    done: false,
  });

  if (arr.length === 1) {
    steps.push({
      opType: "POP",
      phase: "DONE",
      heap: [],
      focusIdx: null,
      compareIdx: null,
      otherChildIdx: null,
      swappedPair: null,
      badgeText: "EMPTY HEAP (SIZE 0)",
      badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-400/50",
      formula: "size-- → 0 (skip Heapify-Down)",
      cLine: "heap->size--; /* size == 0, skip heapify_down */",
      message: `Popped ${minVal}. Because size became 0, no nodes remain and Heapify-Down is skipped.`,
      extracted: minVal,
      done: true,
    });
    return steps;
  }

  const lastLeaf = arr.pop();
  arr[0] = lastLeaf;

  steps.push({
    opType: "POP",
    phase: "PROMOTE_LEAF",
    heap: [...arr],
    focusIdx: 0,
    compareIdx: null,
    otherChildIdx: null,
    swappedPair: null,
    badgeText: `LAST LEAF → [0]`,
    badgeClass: "bg-amber-500/20 text-amber-300 border-amber-400/50",
    formula: `size = ${arr.length}, heap[0] ← ${lastLeaf}`,
    cLine: `heap->size--; heap->data[0] = heap->data[${arr.length}]; // ${lastLeaf}`,
    message: `Moved last leaf ${lastLeaf} into root [0] and shrank size to ${arr.length}. Shape is intact; now sinking ${lastLeaf} down.`,
    extracted: minVal,
    done: false,
  });

  let idx = 0;
  while (true) {
    const left = 2 * idx + 1;
    const right = 2 * idx + 2;
    const hasLeft = left < arr.length;
    const hasRight = right < arr.length;

    if (!hasLeft) {
      steps.push({
        opType: "POP",
        phase: "DONE",
        heap: [...arr],
        focusIdx: idx,
        compareIdx: null,
        otherChildIdx: null,
        swappedPair: null,
        badgeText: "LEAF REACHED → DONE",
        badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-400/50",
        formula: `left = ${left} >= size (${arr.length})`,
        cLine: `/* No children inside bounds [0..${arr.length - 1}]; heapify_down stops */`,
        message: `Node [${idx}]=${arr[idx]} has no children (left=${left} >= size ${arr.length}). Min-Heap invariant is restored!`,
        extracted: minVal,
        done: true,
      });
      return steps;
    }

    let smallest = idx;
    if (hasLeft && arr[left] < arr[smallest]) smallest = left;
    if (hasRight && arr[right] < arr[smallest]) smallest = right;

    const otherChild =
      smallest === left ? (hasRight ? right : null) : smallest === right ? left : hasRight ? right : null;

    const willSwap = smallest !== idx;
    const childSummary = hasRight
      ? `left[${left}]=${arr[left]}, right[${right}]=${arr[right]}`
      : `left[${left}]=${arr[left]} (no right child)`;

    steps.push({
      opType: "POP",
      phase: "COMPARE_DOWN",
      heap: [...arr],
      focusIdx: idx,
      compareIdx: willSwap ? smallest : left,
      otherChildIdx: willSwap ? otherChild : hasRight ? right : null,
      swappedPair: null,
      badgeText: willSwap ? `SMALLEST CHILD [${smallest}]` : "PARENT <= CHILDREN",
      badgeClass: willSwap
        ? "bg-amber-500/20 text-amber-300 border-amber-400/50"
        : "bg-emerald-500/20 text-emerald-300 border-emerald-400/50",
      formula: `left=${left}, right=${hasRight ? right : "N/A"} → smallest=${smallest}`,
      cLine: willSwap
        ? `smallest = ${smallest}; // ${arr[smallest]} < ${arr[idx]}`
        : `smallest == ${idx}; // ${arr[idx]} <= valid children`,
      message: willSwap
        ? `At [${idx}]=${arr[idx]}: inspected ${childSummary}. Smaller child is [${smallest}]=${arr[smallest]} → must swap!`
        : `At [${idx}]=${arr[idx]}: inspected ${childSummary}. Parent is already <= all valid children → invariant restored!`,
      extracted: minVal,
      done: !willSwap,
    });

    if (!willSwap) {
      return steps;
    }

    const tmp = arr[idx];
    arr[idx] = arr[smallest];
    arr[smallest] = tmp;

    steps.push({
      opType: "POP",
      phase: "SWAP_DOWN",
      heap: [...arr],
      focusIdx: smallest,
      compareIdx: idx,
      otherChildIdx: null,
      swappedPair: [idx, smallest],
      badgeText: `SWAPPED [${idx}] ↔ [${smallest}]`,
      badgeClass: "bg-cyan-500/20 text-cyan-300 border-cyan-400/50",
      formula: `idx ← smallest (${smallest})`,
      cLine: `swap(&data[${idx}], &data[${smallest}]); idx = ${smallest};`,
      message: `Promoted smaller child ${arr[idx]} to [${idx}] and sank ${arr[smallest]} down to [${smallest}].`,
      extracted: minVal,
      done: false,
    });

    idx = smallest;
  }
}

export default function Topic1() {
  const sectionRefs = useRef([]);

  // Simulator State
  const [activePresetId, setActivePresetId] = useState("standard");
  const [committedHeap, setCommittedHeap] = useState([10, 20, 15, 40, 50, 30, 25]);
  const [traceSteps, setTraceSteps] = useState([
    {
      opType: "IDLE",
      phase: "READY",
      heap: [10, 20, 15, 40, 50, 30, 25],
      focusIdx: 0,
      compareIdx: null,
      otherChildIdx: null,
      swappedPair: null,
      badgeText: "VALID MIN-HEAP",
      badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-400/50",
      formula: "parent(i) = (i - 1) / 2",
      cLine: "// Ready: enter a value to Push or click Pop-Min to extract root[0]",
      message: "Min-Heap loaded. Push any number to watch Heapify-Up climb, or Pop-Min to watch Heapify-Down sink.",
      extracted: null,
      done: true,
    },
  ]);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [inputValue, setInputValue] = useState("8");
  const [extractedLog, setExtractedLog] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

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

  // Auto-play timer for step-by-step simulation
  useEffect(() => {
    if (!isPlaying) return;
    if (stepIdx >= traceSteps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, traceSteps.length - 1));
    }, 950);
    return () => clearTimeout(timer);
  }, [isPlaying, stepIdx, traceSteps.length]);

  const currentStep = traceSteps[stepIdx] || traceSteps[0];
  const isAtEnd = stepIdx >= traceSteps.length - 1;
  const activeHeap = currentStep.heap;
  const invariantValid = verifyMinHeap(activeHeap);

  const loadPreset = (preset) => {
    setIsPlaying(false);
    setErrorMsg("");
    setActivePresetId(preset.id);
    setCommittedHeap([...preset.data]);
    setExtractedLog([]);
    setTraceSteps([
      {
        opType: "IDLE",
        phase: "READY",
        heap: [...preset.data],
        focusIdx: 0,
        compareIdx: null,
        otherChildIdx: null,
        swappedPair: null,
        badgeText: "PRESET LOADED",
        badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-400/50",
        formula: `size = ${preset.data.length} / ${MAX_VISUAL_CAPACITY}`,
        cLine: `// Loaded preset: ${preset.label}`,
        message: preset.hint,
        extracted: null,
        done: true,
      },
    ]);
    setStepIdx(0);
  };

  const handlePushValue = (rawVal) => {
    setIsPlaying(false);
    setErrorMsg("");
    const parsed = parseInt(rawVal !== undefined ? rawVal : inputValue, 10);
    if (Number.isNaN(parsed)) {
      setErrorMsg("Enter a valid integer (for example: 8, 17, or 45).");
      return;
    }
    const baseHeap = traceSteps.length > 0 ? traceSteps[traceSteps.length - 1].heap : committedHeap;
    if (baseHeap.length >= MAX_VISUAL_CAPACITY) {
      setErrorMsg(`Visualizer tree holds up to ${MAX_VISUAL_CAPACITY} nodes (4 full levels). Pop-Min first!`);
      return;
    }

    const steps = buildPushTrace(baseHeap, parsed);
    setCommittedHeap(steps[steps.length - 1].heap);
    setTraceSteps(steps);
    setStepIdx(0);
    setIsPlaying(true);
    setInputValue("");
  };

  const handlePopMin = () => {
    setIsPlaying(false);
    setErrorMsg("");
    const baseHeap = traceSteps.length > 0 ? traceSteps[traceSteps.length - 1].heap : committedHeap;
    if (baseHeap.length === 0) {
      setErrorMsg("Heap Underflow: cannot Pop-Min from an empty heap (size == 0).");
      return;
    }

    const steps = buildPopMinTrace(baseHeap);
    const popped = steps[0].extracted;
    setCommittedHeap(steps[steps.length - 1].heap);
    setExtractedLog((prev) => [...prev, popped]);
    setTraceSteps(steps);
    setStepIdx(0);
    setIsPlaying(true);
  };

  const handleRandomPush = () => {
    const val = Math.floor(Math.random() * 60) + 1;
    handlePushValue(String(val));
  };

  const handleReset = () => {
    const preset = PRESETS.find((p) => p.id === activePresetId) || PRESETS[0];
    loadPreset(preset);
  };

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
            <span>🪜</span>
            <span>DSA Module 002_002 · Topic 1</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Heapify-Up and Heapify-Down Mechanics: Invariant restoration during push and pop operations
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Every push and pop on a Binary Heap protects two contracts at once: keeping the tree completely packed from left to right, and restoring parent-before-child priority order in O(log N) swaps.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">
              Course: DSA-C-201
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">
              Coder &amp; AccoTax (Barrackpore Lab)
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">
              Mentor: Sukanta Hui
            </span>
          </div>
        </header>

        {/* SECTION 2: PLAIN-ENGLISH ANALOGY & TEACHER'S DESK */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                🏥
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher's Desk: The Emergency Triage Ladder Analogy
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Plain-English Mental Model &amp; Barrackpore Lab Classroom Discussion
                </p>
              </div>
            </div>

            {/* 3-Card Analogy */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-cyan-400 font-bold">1. Push = Walk-In Patient Climbs Up</div>
                <p className="leading-relaxed">
                  Suppose an emergency ward ranks patients by urgency number (smaller number = more urgent). A new patient always takes the <strong>next empty seat at the back</strong> (index <code className="text-cyan-300 font-mono">size</code>). If their urgency beats their supervisor above, they swap seats upward (<strong>Heapify-Up</strong>) until the boss above them is strictly more urgent.
                </p>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-amber-400 font-bold">2. Pop-Min = Doctor Calls #1 &amp; Last Seat Fills In</div>
                <p className="leading-relaxed">
                  The doctor always treats the person at the front desk (root <code className="text-amber-300 font-mono">[0]</code>). To avoid sliding everyone forward one chair, we move the <strong>very last patient</strong> into seat <code className="font-mono">[0]</code>, then let them step down (<strong>Heapify-Down</strong>), always swapping with the <em>more urgent</em> of their two direct subordinates.
                </p>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-emerald-400 font-bold">3. Shape First, Priority Second</div>
                <p className="leading-relaxed">
                  Because Push only appends at the tail and Pop-Min only deletes the tail, the array <strong>never develops empty holes</strong>. Only one local parent-child link can be out of order at a time, and fixing that single path takes at most tree height steps.
                </p>
              </div>
            </div>

            {/* Classroom Dialogue */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
              <h3 className="text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base">
                <span>💬</span> Barrackpore Lab Classroom Discussion
              </h3>
              <div className="space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300">
                <p>
                  <strong className="text-emerald-400">Swadeep:</strong>{" "}
                  <em>"Sir, when we call Pop-Min, why don't we just delete index 0 and shift elements [1..N-1] one step left? Isn't the root gone anyway?"</em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>"Try tracing what happens to index 1 and index 2 if you shift left, Swadeep! Index 2 becomes index 1, which suddenly makes index 3 and 4 its children instead of 5 and 6—the entire tree wiring scrambles, AND shifting costs O(N) time. Swapping the last leaf into index 0 keeps every level packed in O(1) time."</em>
                </p>
                <p>
                  <strong className="text-sky-400">Tuhina:</strong>{" "}
                  <em>"And during Heapify-Down, if my node is 35, left child is 12, and right child is 20, why can't I swap with 20 since 20 is also smaller than 35?"</em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>"Because 20 would sit at the parent seat directly above 12! Then parent 20 would be larger than left child 12, breaking the Min-Heap contract. In a Min-Heap, you must ALWAYS promote the smaller of the two valid children."</em>
                </p>
                <p>
                  <strong className="text-amber-300">Abhronila:</strong>{" "}
                  <em>"Wait—what if a node only has a left child and no right child? Yesterday my C loop crashed checking <code className="font-mono text-amber-200">data[right]</code>!"</em>
                </p>
                <p>
                  <strong className="text-purple-300">Debangshu:</strong>{" "}
                  <em>"Same thing bit me on a 2-element heap! Index 0 had <code className="font-mono text-cyan-300">left = 1 (&lt; 2)</code>, but <code className="font-mono text-rose-300">right = 2</code> was outside <code className="font-mono">size</code>. Guarding both <code className="font-mono">left &lt; size</code> and <code className="font-mono">right &lt; size</code> separately fixed it."</em>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE MIN-HEAP PUSH & POP-MIN SIMULATOR */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            {/* Simulator Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🔬</span> Min-Heap Push (Heapify-Up) &amp; Pop-Min (Heapify-Down) Simulator
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Insert any integer to trace Heapify-Up climbing toward the root, or Pop-Min to watch the last leaf replace the root and sift down.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-300">
                  size: <strong className="text-white">{activeHeap.length}</strong> / {MAX_VISUAL_CAPACITY}
                </span>
                <span
                  className={`px-3 py-1.5 rounded-lg border font-bold ${
                    invariantValid
                      ? "bg-emerald-950/60 border-emerald-500/40 text-emerald-300"
                      : "bg-amber-950/60 border-amber-500/40 text-amber-300"
                  }`}
                >
                  {invariantValid ? "Invariant: VALID" : "Invariant: RESTORING..."}
                </span>
              </div>
            </div>

            {/* Preset Bar */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-slate-400 mr-1">Presets:</span>
              {PRESETS.map((preset) => {
                const isActive = preset.id === activePresetId;
                return (
                  <button
                    key={preset.id}
                    onClick={() => loadPreset(preset)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono border transition ${
                      isActive
                        ? "bg-cyan-950/80 border-cyan-400 text-cyan-200 shadow-md"
                        : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {/* Operation Controls: Push & Pop-Min */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center bg-slate-950/80 border border-slate-800 rounded-xl p-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handlePushValue();
                }}
                className="lg:col-span-6 flex flex-wrap items-center gap-2"
              >
                <input
                  type="number"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Key (e.g. 8)"
                  className="w-28 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-cyan-200 font-mono focus:outline-none focus:border-cyan-400"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow"
                >
                  ⬆ Push (Heapify-Up)
                </button>
                <button
                  type="button"
                  onClick={handleRandomPush}
                  className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-sky-300 border border-slate-700 text-xs font-mono transition"
                >
                  + Random
                </button>
              </form>

              <div className="lg:col-span-6 flex flex-wrap items-center lg:justify-end gap-2">
                <button
                  type="button"
                  onClick={handlePopMin}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow"
                >
                  ⬇ Pop-Min (Heapify-Down)
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs sm:text-sm transition"
                >
                  Reset Heap
                </button>
              </div>
            </div>

            {errorMsg && (
              <div className="px-4 py-2.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs font-mono">
                ⚠️ {errorMsg}
              </div>
            )}

            {/* Step Status & C Trace Banner */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-5 bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2.5 py-1 rounded-md border text-[11px] font-mono font-bold ${currentStep.badgeClass}`}>
                    {currentStep.badgeText}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    Step {stepIdx + 1} / {traceSteps.length}
                  </span>
                </div>
                <div className="text-xs font-mono text-sky-300">
                  Index Math: <span className="text-white">{currentStep.formula}</span>
                </div>
              </div>

              <div className="md:col-span-7 bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between gap-1.5">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  Live C Operation Trace
                </div>
                <code className="text-xs font-mono text-emerald-300 break-all">
                  {currentStep.cLine}
                </code>
              </div>
            </div>

            {/* Complete Binary Tree SVG View */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono text-slate-400 uppercase tracking-wider">
                  Complete Binary Tree View (0-Indexed Topology)
                </span>
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
                  <span className="flex items-center gap-1.5 text-cyan-300">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" /> Active Focus
                  </span>
                  <span className="flex items-center gap-1.5 text-amber-300">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> Compared Target
                  </span>
                  <span className="flex items-center gap-1.5 text-emerald-300">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" /> Swapped / Valid
                  </span>
                </div>
              </div>

              {activeHeap.length === 0 ? (
                <div className="h-44 flex items-center justify-center text-sm font-mono text-slate-500 italic">
                  [ Heap is empty (size == 0) — Push any key to plant a new root! ]
                </div>
              ) : (
                <div className="w-full overflow-x-auto">
                  <svg
                    viewBox="0 0 680 308"
                    className="w-full min-w-[540px] max-h-[300px] mx-auto select-none"
                    role="img"
                    aria-label="Min-Heap Binary Tree Visualization"
                  >
                    {/* Edges */}
                    {activeHeap.map((_, idx) => {
                      if (idx === 0) return null;
                      const parentIdx = Math.floor((idx - 1) / 2);
                      const pCoord = getTreeCoordinates(parentIdx);
                      const cCoord = getTreeCoordinates(idx);
                      const isActiveEdge =
                        (currentStep.focusIdx === idx && currentStep.compareIdx === parentIdx) ||
                        (currentStep.focusIdx === parentIdx && currentStep.compareIdx === idx) ||
                        (currentStep.swappedPair &&
                          currentStep.swappedPair.includes(idx) &&
                          currentStep.swappedPair.includes(parentIdx));

                      return (
                        <line
                          key={`edge-${parentIdx}-${idx}`}
                          x1={pCoord.x}
                          y1={pCoord.y}
                          x2={cCoord.x}
                          y2={cCoord.y}
                          stroke={isActiveEdge ? "#22d3ee" : "#334155"}
                          strokeWidth={isActiveEdge ? 3 : 2}
                          strokeDasharray={isActiveEdge && !currentStep.swappedPair ? "5 4" : undefined}
                        />
                      );
                    })}

                    {/* Nodes */}
                    {activeHeap.map((val, idx) => {
                      const { x, y } = getTreeCoordinates(idx);
                      const isFocus = currentStep.focusIdx === idx;
                      const isCompare = currentStep.compareIdx === idx;
                      const isOtherChild = currentStep.otherChildIdx === idx;
                      const isSwapped = currentStep.swappedPair && currentStep.swappedPair.includes(idx);

                      let fill = "#0f172a";
                      let stroke = "#475569";
                      let textColor = "#e2e8f0";

                      if (isSwapped) {
                        fill = "#064e3b";
                        stroke = "#34d399";
                        textColor = "#ecfdf5";
                      } else if (isFocus) {
                        fill = "#164e63";
                        stroke = "#22d3ee";
                        textColor = "#ecfeff";
                      } else if (isCompare) {
                        fill = "#451a03";
                        stroke = "#fbbf24";
                        textColor = "#fef3c7";
                      } else if (isOtherChild) {
                        fill = "#1e1b4b";
                        stroke = "#818cf8";
                        textColor = "#e0e7ff";
                      }

                      return (
                        <g key={`node-${idx}`}>
                          <circle
                            cx={x}
                            cy={y}
                            r={20}
                            fill={fill}
                            stroke={stroke}
                            strokeWidth={isFocus || isCompare || isSwapped ? 3 : 2}
                          />
                          <text
                            x={x}
                            y={y + 5}
                            textAnchor="middle"
                            fill={textColor}
                            fontSize="14"
                            fontWeight="bold"
                            fontFamily="monospace"
                          >
                            {val}
                          </text>
                          <text
                            x={x}
                            y={y + 33}
                            textAnchor="middle"
                            fill="#94a3b8"
                            fontSize="10"
                            fontFamily="monospace"
                          >
                            [{idx}]
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              )}
            </div>

            {/* Contiguous 1D Array Memory Strip */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="text-slate-400 uppercase tracking-wider">
                  1D Contiguous Array Representation (data[0 .. {Math.max(0, activeHeap.length - 1)}])
                </span>
                {extractedLog.length > 0 && (
                  <span className="text-amber-300">
                    Popped Sequence: [{extractedLog.join(", ")}]
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 min-h-[64px]">
                {activeHeap.length === 0 ? (
                  <span className="text-xs font-mono text-slate-500 italic">data[] = []</span>
                ) : (
                  activeHeap.map((val, idx) => {
                    const isFocus = currentStep.focusIdx === idx;
                    const isCompare = currentStep.compareIdx === idx;
                    const isOther = currentStep.otherChildIdx === idx;
                    const isSwapped = currentStep.swappedPair && currentStep.swappedPair.includes(idx);

                    let roleLabel = idx === 0 ? "ROOT" : "";
                    if (isFocus) roleLabel = "FOCUS";
                    else if (isCompare) roleLabel = currentStep.opType === "PUSH" ? "PARENT" : "SMALLEST";
                    else if (isOther) roleLabel = "SIBLING";

                    return (
                      <div
                        key={`cell-${idx}`}
                        className={`min-w-[58px] px-3 py-2 rounded-xl border font-mono text-center transition-all ${
                          isSwapped
                            ? "bg-emerald-950/70 border-emerald-400 text-emerald-100 scale-105"
                            : isFocus
                            ? "bg-cyan-950/80 border-cyan-400 text-cyan-100 scale-105"
                            : isCompare
                            ? "bg-amber-950/70 border-amber-400 text-amber-100"
                            : isOther
                            ? "bg-indigo-950/60 border-indigo-400 text-indigo-100"
                            : "bg-slate-900 border-slate-800 text-slate-200"
                        }`}
                      >
                        <div className="text-[10px] text-slate-400">[{idx}]</div>
                        <div className="text-base font-bold">{val}</div>
                        <div className="text-[9px] text-cyan-400 h-3">{roleLabel}</div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Playback Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx((prev) => Math.max(0, prev - 1));
                }}
                disabled={stepIdx === 0}
                className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 disabled:opacity-40 text-slate-200 border border-slate-700 text-xs sm:text-sm font-semibold transition"
              >
                ◀ Step Back
              </button>
              <button
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx((prev) => Math.min(traceSteps.length - 1, prev + 1));
                }}
                disabled={isAtEnd}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition"
              >
                Step Forward ▶
              </button>
              <button
                onClick={() => {
                  if (isAtEnd) setStepIdx(0);
                  setIsPlaying((p) => !p);
                }}
                disabled={traceSteps.length <= 1}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition"
              >
                {isPlaying ? "⏸ Pause" : "▶ Auto-Play"}
              </button>
              <button
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx(traceSteps.length - 1);
                }}
                disabled={isAtEnd}
                className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 disabled:opacity-40 text-sky-300 border border-slate-800 text-xs sm:text-sm font-semibold transition"
              >
                Skip to End ⏭
              </button>
            </div>

            {/* Narration Bar */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-start gap-2.5">
              <span>💡</span>
              <span className="leading-relaxed">{currentStep.message}</span>
            </div>
          </div>
        </section>

        {/* SECTION 4: CORE MECHANICS, CORNER CASES & COMPLEXITY SUMMARY */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>📚</span> Core Mechanics, Corner Cases &amp; Complexity Bounds
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: Heapify-Up */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400">1️⃣ Heapify-Up (Push &amp; Decrease-Key)</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Appending a new key at index <code className="font-mono text-cyan-300">size</code> protects the Complete Binary Tree shape immediately. Only the single path up to root <code className="font-mono">[0]</code> might violate Min-Heap order.
              </p>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                <li>Parent index is <code className="font-mono text-sky-300">(idx - 1) / 2</code>.</li>
                <li>While <code className="font-mono">idx &gt; 0</code> and <code className="font-mono text-amber-300">data[idx] &lt; data[parent]</code>, swap and climb.</li>
                <li>As soon as <code className="font-mono">data[parent] ≤ data[idx]</code>, stop—ancestors above are already valid.</li>
              </ul>
            </div>

            {/* Card 2: Heapify-Down */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-400">2️⃣ Heapify-Down (Pop-Min &amp; Increase-Key)</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Pop-Min removes root <code className="font-mono">[0]</code>, copies the last leaf <code className="font-mono">data[size - 1]</code> to <code className="font-mono">[0]</code>, decrements <code className="font-mono">size</code>, and sinks the misplaced key downward.
              </p>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                <li>Inspect <code className="font-mono text-sky-300">left = 2 * idx + 1</code> and <code className="font-mono text-sky-300">right = 2 * idx + 2</code>.</li>
                <li>Pick <code className="font-mono text-emerald-300">smallest</code> among <code className="font-mono">[idx, left, right]</code> within <code className="font-mono">size</code>.</li>
                <li>If <code className="font-mono">smallest == idx</code>, stop; otherwise swap and continue from <code className="font-mono">smallest</code>.</li>
              </ul>
            </div>

            {/* Card 3: Corner Cases */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-rose-400">3️⃣ Critical Corner Cases &amp; Beginner Bugs</h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                <li>
                  <strong>Empty &amp; Single-Node Pop:</strong> Reject <code className="font-mono text-rose-300">size == 0</code> before reading <code className="font-mono">data[0]</code>. When <code className="font-mono">size == 1</code> drops to <code className="font-mono">0</code>, skip Heapify-Down.
                </li>
                <li>
                  <strong>Missing Right Child:</strong> A node can have <code className="font-mono">left &lt; size</code> while <code className="font-mono">right == size</code>. Never assume a right child exists just because left exists!
                </li>
                <li>
                  <strong>Duplicate Keys:</strong> Use strict <code className="font-mono">&lt;</code> instead of <code className="font-mono">≤</code> so equal values stop early without pointless swaps.
                </li>
                <li>
                  <strong>Swapping with Larger Child:</strong> Promoting the larger child in a Min-Heap immediately breaks order above the smaller sibling.
                </li>
              </ul>
            </div>

            {/* Card 4: Min vs Max & Hole-Shifting */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-emerald-400">4️⃣ Max-Heap Symmetry &amp; Hole-Shifting</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Every structural invariant and index formula stays identical for a Max-Heap—only the comparison signs invert so larger keys bubble up and smaller keys sink down.
              </p>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 space-y-1">
                <div>Min-Heap: child &lt; parent (promote smallest child)</div>
                <div>Max-Heap: child &gt; parent (promote largest child)</div>
                <div className="text-slate-400 pt-1">
                  Optimization: hole-shifting saves the key in a temp register, shifts parents down (1 write/level), and writes once at the final index.
                </div>
              </div>
            </div>
          </div>

          {/* Complexity Summary Table */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
            <h3 className="text-lg font-bold text-cyan-300">⏱️ Time, Space &amp; Comparison Budget</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              In an N-element Complete Binary Tree of height <code className="font-mono text-cyan-300">h = floor(log2 N)</code>, Heapify-Up climbs at most <code className="font-mono">h</code> levels (1 comparison/level), while Heapify-Down descends at most <code className="font-mono">h</code> levels (up to 2 comparisons/level).
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm font-mono border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 pr-4">Operation</th>
                    <th className="py-2 pr-4">Worst-Case Time</th>
                    <th className="py-2 pr-4">Average Time</th>
                    <th className="py-2 pr-4">Max Comparisons</th>
                    <th className="py-2">Aux Space (Iterative)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-slate-200">
                  <tr>
                    <td className="py-2.5 pr-4 text-sky-300">peek_min()</td>
                    <td className="py-2.5 pr-4 text-emerald-300 font-bold">O(1)</td>
                    <td className="py-2.5 pr-4 text-emerald-300">O(1)</td>
                    <td className="py-2.5 pr-4">0</td>
                    <td className="py-2.5">O(1)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 text-cyan-300">push(x) + Heapify-Up</td>
                    <td className="py-2.5 pr-4 text-amber-300 font-bold">O(log N)</td>
                    <td className="py-2.5 pr-4 text-emerald-300">O(1) random*</td>
                    <td className="py-2.5 pr-4">floor(log2 N)</td>
                    <td className="py-2.5">O(1)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 text-amber-300">pop_min() + Heapify-Down</td>
                    <td className="py-2.5 pr-4 text-amber-300 font-bold">O(log N)</td>
                    <td className="py-2.5 pr-4 text-amber-300">Theta(log N)</td>
                    <td className="py-2.5 pr-4">2 * floor(log2 N)</td>
                    <td className="py-2.5">O(1)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 text-purple-300">Extract All N Elements</td>
                    <td className="py-2.5 pr-4 text-sky-300 font-bold">O(N log N)</td>
                    <td className="py-2.5 pr-4 text-sky-300">O(N log N)</td>
                    <td className="py-2.5 pr-4">~2 N log2 N</td>
                    <td className="py-2.5">O(1)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-slate-400 font-mono">
              * Random push is O(1) on average because over 50% of nodes sit on the bottom leaf level, so a random new key stops climbing after ~1-2 levels.
            </p>
          </div>
        </section>

        {/* SECTION 5: RUNNABLE C IMPLEMENTATION */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <span>🛠️</span> Runnable Production C Implementation
          </h2>
          <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="heapify_mechanics_demo.c" />
        </section>

        {/* SECTION 6: FAQS / PRACTICE MCQS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate questions={questions} />
        </section>

        {/* SECTION 7: PRINTABLE STUDY NOTE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic Note: Heapify-Up and Heapify-Down Mechanics"
          />
        </section>

        {/* SECTION 8: MENTOR CARD */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <Teacher
            topicName="Heapify-Up and Heapify-Down Mechanics"
            mentorAdvice="Always ask two questions before writing a single line of heap code: (1) Did I preserve the Complete Binary Tree shape first? (2) Did I compare against the SMALLER valid child before swapping down? Master those two invariants and Priority Queues, Heapsort, and Dijkstra become effortless."
          />
        </section>
      </div>
    </>
  );
}
