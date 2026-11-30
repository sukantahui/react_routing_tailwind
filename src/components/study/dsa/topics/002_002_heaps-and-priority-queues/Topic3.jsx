import React, { useEffect, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic3_files/topic3_questions";
import noteText from "./topic3_files/topic3_note.txt?raw";
import demoCode from "./topic3_files/priority_queue_demo.c?raw";

const SAMPLE_TASKS = [
  "Cardiac Arrest",
  "Stroke Alert",
  "High Fever",
  "Deep Laceration",
  "Ankle Sprain",
  "Severe Asthma",
  "Migraine Check",
  "Fractured Wrist",
  "Allergic Shock",
  "Routine Dressing",
];

function compareItems(a, b, mode) {
  if (a.priority !== b.priority) {
    return mode === "max"
      ? a.priority > b.priority
        ? 1
        : -1
      : a.priority < b.priority
      ? 1
      : -1;
  }
  // FIFO tie-breaker using monotonic arrival id
  return a.id < b.id ? 1 : a.id > b.id ? -1 : 0;
}

function buildHeapFromList(list, mode) {
  const arr = [...list];
  const n = arr.length;
  for (let start = Math.floor(n / 2) - 1; start >= 0; start--) {
    let i = start;
    while (2 * i + 1 < n) {
      let best = 2 * i + 1;
      const right = best + 1;
      if (right < n && compareItems(arr[right], arr[best], mode) > 0) {
        best = right;
      }
      if (compareItems(arr[best], arr[i], mode) > 0) {
        const tmp = arr[i];
        arr[i] = arr[best];
        arr[best] = tmp;
        i = best;
      } else {
        break;
      }
    }
  }
  return arr;
}

const INITIAL_ITEMS = [
  { id: 101, name: "High Fever", priority: 7, addr: "0x2A10" },
  { id: 102, name: "Ankle Sprain", priority: 3, addr: "0x2A38" },
  { id: 103, name: "Deep Laceration", priority: 5, addr: "0x2A60" },
];

export default function Topic3() {
  const sectionRefs = useRef([]);

  // Priority Queue Simulator State
  const [pqMode, setPqMode] = useState("max"); // "max" (ER Triage) | "min" (Shortest Job)
  const [heap, setHeap] = useState(() => buildHeapFromList(INITIAL_ITEMS, "max"));
  const [capacity, setCapacity] = useState(4);
  const [resizeCount, setResizeCount] = useState(0);
  const [nextId, setNextId] = useState(104);
  const [taskNameInput, setTaskNameInput] = useState("");
  const [priorityInput, setPriorityInput] = useState("9");
  const [servedLog, setServedLog] = useState([]);
  const [highlightedIndices, setHighlightedIndices] = useState([]);
  const [alertKind, setAlertKind] = useState(null); // null | "enqueue" | "resize" | "dequeue" | "peek" | "underflow"

  const [execTrace, setExecTrace] = useState({
    op: "READY",
    cCall: "pq_create(4, cmp_triage_max)",
    swapSteps: ["Heap initialized with 3 triage tasks inside capacity = 4 slots."],
    summary:
      "Enqueue tasks to watch Sift-Up and watch capacity double (4 -> 8 -> 16) when size hits capacity!",
  });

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

  const makeAddr = (id) => `0x${(0x2a00 + (id - 100) * 0x28).toString(16).toUpperCase()}`;

  const handleModeSwitch = (nextMode) => {
    if (nextMode === pqMode) return;
    const rebuilt = buildHeapFromList(heap, nextMode);
    setPqMode(nextMode);
    setHeap(rebuilt);
    setHighlightedIndices(rebuilt.length > 0 ? [0] : []);
    setAlertKind("peek");
    setExecTrace({
      op: "COMPARATOR SWITCH",
      cCall:
        nextMode === "max"
          ? "pq->cmp = cmp_triage_max  // Higher priority number wins"
          : "pq->cmp = cmp_triage_min  // Lower priority number wins",
      swapSteps: [
        `Re-heapified ${rebuilt.length} items using the ${
          nextMode === "max" ? "Max-Priority" : "Min-Priority"
        } comparator.`,
      ],
      summary:
        nextMode === "max"
          ? "Switched comparator to MAX-PRIORITY (ER Triage: highest urgency number sits at data[0])."
          : "Switched comparator to MIN-PRIORITY (Shortest Job First: smallest number sits at data[0]).",
    });
  };

  const enqueueSingle = (currentHeap, currentCap, currentId, currentResizeCount, name, pri, mode) => {
    let nextCap = currentCap;
    let didResize = false;
    let nextResizeCount = currentResizeCount;

    if (currentHeap.length >= currentCap) {
      nextCap = currentCap * 2;
      didResize = true;
      nextResizeCount += 1;
    }

    const newItem = {
      id: currentId,
      name,
      priority: pri,
      addr: makeAddr(currentId),
    };

    const nextArr = [...currentHeap, newItem];
    let i = nextArr.length - 1;
    const swaps = [];
    const touched = [i];

    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (compareItems(nextArr[i], nextArr[parent], mode) > 0) {
        swaps.push(
          `Sift-Up: swap(data[${i}] Pri ${nextArr[i].priority}, data[${parent}] Pri ${nextArr[parent].priority})`
        );
        const tmp = nextArr[i];
        nextArr[i] = nextArr[parent];
        nextArr[parent] = tmp;
        touched.push(parent);
        i = parent;
      } else {
        swaps.push(
          `Heap invariant satisfied: data[${i}] (Pri ${nextArr[i].priority}) stops below parent data[${parent}] (Pri ${nextArr[parent].priority}).`
        );
        break;
      }
    }

    if (swaps.length === 0) {
      swaps.push("Placed directly at root data[0] (queue was empty).");
    }

    return {
      nextArr,
      nextCap,
      didResize,
      nextResizeCount,
      newItem,
      finalIdx: i,
      swaps,
      touched,
    };
  };

  const handleEnqueue = () => {
    const parsedPri = parseInt(priorityInput, 10);
    const pri = !isNaN(parsedPri) ? Math.max(1, Math.min(99, parsedPri)) : Math.floor(Math.random() * 10 + 1);
    const chosenName =
      taskNameInput.trim() !== ""
        ? taskNameInput.trim().slice(0, 24)
        : SAMPLE_TASKS[(nextId - 101) % SAMPLE_TASKS.length];

    const res = enqueueSingle(heap, capacity, nextId, resizeCount, chosenName, pri, pqMode);

    setHeap(res.nextArr);
    setCapacity(res.nextCap);
    setResizeCount(res.nextResizeCount);
    setNextId((id) => id + 1);
    setTaskNameInput("");
    setHighlightedIndices(res.touched);
    setAlertKind(res.didResize ? "resize" : "enqueue");

    const resizeLine = res.didResize
      ? [`[RESIZE] size (${heap.length}) == capacity (${capacity}) -> realloc() doubled capacity ${capacity} -> ${res.nextCap} slots!`]
      : [];

    setExecTrace({
      op: res.didResize ? "RESIZE + ENQUEUE" : "ENQUEUE O(log N)",
      cCall: `pq_enqueue(pq, make_task(${res.newItem.id}, ${res.newItem.priority}, "${res.newItem.name}"))`,
      swapSteps: [...resizeLine, ...res.swaps],
      summary: res.didResize
        ? `Capacity doubled from ${capacity} to ${res.nextCap} via realloc()! Enqueued "${res.newItem.name}" (Pri ${res.newItem.priority}), settling at data[${res.finalIdx}].`
        : `Enqueued "${res.newItem.name}" (Pri ${res.newItem.priority}) at ${res.newItem.addr}; after Sift-Up it settled at data[${res.finalIdx}].`,
    });
  };

  const handleBurstEnqueue = () => {
    let currArr = heap;
    let currCap = capacity;
    let currId = nextId;
    let currResizes = resizeCount;
    const allLogs = [];
    let anyResize = false;

    const presets = [
      { name: "Cardiac Arrest", pri: 10 },
      { name: "Stroke Alert", pri: 9 },
      { name: "Routine Check", pri: 2 },
    ];

    presets.forEach((p) => {
      const res = enqueueSingle(currArr, currCap, currId, currResizes, p.name, p.pri, pqMode);
      if (res.didResize) {
        anyResize = true;
        allLogs.push(`[RESIZE] capacity doubled ${currCap} -> ${res.nextCap} before inserting "${p.name}"`);
      }
      allLogs.push(`Enqueued #${currId} "${p.name}" (Pri ${p.pri}) -> settled at data[${res.finalIdx}]`);
      currArr = res.nextArr;
      currCap = res.nextCap;
      currId += 1;
      currResizes = res.nextResizeCount;
    });

    setHeap(currArr);
    setCapacity(currCap);
    setNextId(currId);
    setResizeCount(currResizes);
    setHighlightedIndices([0]);
    setAlertKind(anyResize ? "resize" : "enqueue");
    setExecTrace({
      op: anyResize ? "BURST + REALLOC" : "BURST ENQUEUE",
      cCall: "3x pq_enqueue(pq, item)  // stress-testing dynamic growth",
      swapSteps: allLogs,
      summary: anyResize
        ? `Inserted 3 tasks and triggered dynamic capacity doubling! Current size = ${currArr.length}, capacity = ${currCap}.`
        : `Inserted 3 tasks into existing buffer (size = ${currArr.length}/${currCap}).`,
    });
  };

  const handlePeek = () => {
    if (heap.length === 0) {
      setAlertKind("underflow");
      setHighlightedIndices([]);
      setExecTrace({
        op: "PEEK GUARD",
        cCall: "pq_peek(pq) -> NULL (size == 0)",
        swapSteps: ["Guard check: pq->size == 0, returned NULL safely in O(1)."],
        summary: "Queue is empty! pq_peek() returned NULL without dereferencing data[0].",
      });
      return;
    }

    const top = heap[0];
    setAlertKind("peek");
    setHighlightedIndices([0]);
    setExecTrace({
      op: "PEEK O(1)",
      cCall: `pq_peek(pq) -> data[0] (${top.addr})`,
      swapSteps: [`Direct O(1) read at root index 0: #${top.id} "${top.name}" (Pri ${top.priority}). Zero swaps.`],
      summary: `Top priority task is #${top.id} "${top.name}" (Pri ${top.priority}) at data[0]. Queue size remains ${heap.length}.`,
    });
  };

  const handleDequeue = () => {
    if (heap.length === 0) {
      setAlertKind("underflow");
      setHighlightedIndices([]);
      setExecTrace({
        op: "UNDERFLOW GUARD",
        cCall: "pq_dequeue(pq) -> NULL (size == 0)",
        swapSteps: ["Guard check: pq->size == 0 prevented unsigned size_t underflow!"],
        summary: "Underflow blocked! Cannot dequeue from an empty priority queue (pq_dequeue returns NULL).",
      });
      return;
    }

    const served = heap[0];
    const nextArr = [...heap];
    const swaps = [];
    const touched = [0];

    if (nextArr.length === 1) {
      nextArr.pop();
      swaps.push(`Removed sole root #${served.id} "${served.name}". Heap is now empty (size = 0).`);
    } else {
      const last = nextArr.pop();
      nextArr[0] = last;
      swaps.push(
        `Replaced root #${served.id} (Pri ${served.priority}) with last leaf #${last.id} (Pri ${last.priority}) at data[0].`
      );

      let i = 0;
      const n = nextArr.length;
      while (2 * i + 1 < n) {
        const left = 2 * i + 1;
        const right = left + 1;
        let best = left;

        if (right < n && compareItems(nextArr[right], nextArr[left], pqMode) > 0) {
          best = right;
        }

        if (compareItems(nextArr[best], nextArr[i], pqMode) > 0) {
          swaps.push(
            `Sift-Down: swap(data[${i}] Pri ${nextArr[i].priority}, data[${best}] Pri ${nextArr[best].priority})`
          );
          const tmp = nextArr[i];
          nextArr[i] = nextArr[best];
          nextArr[best] = tmp;
          touched.push(best);
          i = best;
        } else {
          swaps.push(`Heap invariant restored at data[${i}] (Pri ${nextArr[i].priority}).`);
          break;
        }
      }
    }

    setHeap(nextArr);
    setServedLog((prev) => [served, ...prev].slice(0, 6));
    setHighlightedIndices(touched);
    setAlertKind("dequeue");
    setExecTrace({
      op: "DEQUEUE O(log N)",
      cCall: `served = (TriageTask *)pq_dequeue(pq); // #${served.id} "${served.name}", then free(served)`,
      swapSteps: swaps,
      summary: `Served #${served.id} "${served.name}" (Pri ${served.priority}). ${
        nextArr.length > 0
          ? `New top at data[0] is #${nextArr[0].id} "${nextArr[0].name}" (Pri ${nextArr[0].priority}).`
          : "Queue is now empty."
      }`,
    });
  };

  const handleEmptyQueue = () => {
    setHeap([]);
    setHighlightedIndices([]);
    setAlertKind("underflow");
    setExecTrace({
      op: "EMPTY",
      cCall: "pq->size = 0  // capacity stays allocated until pq_destroy()",
      swapSteps: [
        `Cleared active items (size = 0), while dynamic array capacity (${capacity} slots) remains ready for reuse.`,
      ],
      summary: "Emptied all active items. Try clicking Peek or Dequeue to test the empty-queue guard!",
    });
  };

  const handleReset = () => {
    const initial = buildHeapFromList(INITIAL_ITEMS, pqMode);
    setHeap(initial);
    setCapacity(4);
    setResizeCount(0);
    setNextId(104);
    setServedLog([]);
    setHighlightedIndices([]);
    setAlertKind(null);
    setTaskNameInput("");
    setPriorityInput("9");
    setExecTrace({
      op: "RESET",
      cCall: `pq_create(4, ${pqMode === "max" ? "cmp_triage_max" : "cmp_triage_min"})`,
      swapSteps: ["Reset dynamic array to capacity = 4 with 3 initial triage tasks."],
      summary: "Simulator reset to initial state (size = 3, capacity = 4).",
    });
  };

  // Group heap indices by tree level for clean visual rendering
  const treeLevels = [];
  if (heap.length > 0) {
    let idx = 0;
    let levelSize = 1;
    while (idx < heap.length) {
      treeLevels.push(heap.slice(idx, idx + levelSize).map((item, offset) => ({ item, index: idx + offset })));
      idx += levelSize;
      levelSize *= 2;
    }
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

      <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* SECTION 1: HEADER & METADATA */}
        <header ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg">
            <span>🏥</span>
            <span>DSA Module 002_002 · Topic 3</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Priority Queue Implementation in C: Generic priority queue struct backed by dynamic array heap
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Build a reusable, type-agnostic Priority Queue in C using <code className="font-mono text-cyan-300">void **</code> pointers, a comparator callback, <code className="font-mono text-amber-300">realloc()</code> capacity doubling, and <code className="font-mono text-emerald-300">O(log N)</code> sift-up / sift-down operations.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">Course: DSA-C-202</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">Coder &amp; AccoTax (Barrackpore Lab)</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">Mentor: Sukanta Hui</span>
          </div>
        </header>

        {/* SECTION 2: ANALOGY & TEACHER'S DESK CLASSROOM DIALOGUE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                🚑
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher's Desk: The Hospital ER Triage Desk &amp; Stretchable Waiting Bench
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Plain-English Mental Model &amp; Barrackpore Lab Discussion
                </p>
              </div>
            </div>

            {/* 3-Card Analogy */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-cyan-400 font-bold">1. Urgency Beats Arrival Time</div>
                <p className="leading-relaxed">
                  In a regular canteen line (FIFO queue), whoever arrives first gets served first. In a hospital Emergency Room, a patient arriving with a <strong>Cardiac Arrest (Pri 10)</strong> jumps straight ahead of someone waiting with an <strong>Ankle Sprain (Pri 3)</strong>.
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-sky-400 font-bold">2. One Generic Clipboard (`void *` + `cmp`)</div>
                <p className="leading-relaxed">
                  Instead of building one Priority Queue for ER patients, another for Dijkstra graph edges, and a third for Huffman nodes, our C struct holds generic <code className="font-mono text-sky-300">void *</code> tags plus a <code className="font-mono text-amber-300">cmp</code> rulebook that defines who wins.
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-emerald-400 font-bold">3. Auto-Doubling Bench (`realloc`)</div>
                <p className="leading-relaxed">
                  What if a 4-seat waiting bench fills up during a busy night? Rather than turning patients away (static overflow), we double the bench via <code className="font-mono text-emerald-300">realloc()</code> (4 → 8 → 16) so enqueues stay <code className="font-mono">O(log N)</code> amortized!
                </p>
              </div>
            </div>

            {/* Classroom Dialogue with Sukanta Sir, Swadeep, Tuhina, Abhronila, Debangshu */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
              <h3 className="text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base">
                <span>💬</span> Barrackpore Lab Classroom Discussion
              </h3>
              <div className="space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300">
                <p>
                  <strong className="text-emerald-400">Swadeep:</strong>{" "}
                  <em>
                    "Sir, in C++ we have <code className="font-mono text-cyan-300">std::priority_queue&lt;T&gt;</code>, but C has no templates. How can one <code className="font-mono text-sky-300">PriorityQueue</code> struct store ER patients today and Huffman tree nodes tomorrow?"
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    "Store an array of generic pointers—<code className="font-mono text-sky-300">void **data</code>—and a comparator function pointer <code className="font-mono text-amber-300">int (*cmp)(const void *a, const void *b)</code>. Inside sift-up and sift-down, the heap never inspects struct fields directly; it just asks <code className="font-mono">cmp(data[child], data[parent]) &gt; 0</code>!"
                  </em>
                </p>
                <p>
                  <strong className="text-emerald-400">Tuhina:</strong>{" "}
                  <em>
                    "And when <code className="font-mono text-amber-300">size == capacity</code>, why double capacity with <code className="font-mono">capacity * 2</code>? Also, can we write <code className="font-mono text-rose-300">pq-&gt;data = realloc(pq-&gt;data, ...)</code> directly?"
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    "Two sharp points, Tuhina! Doubling keeps total pointer copies across N insertions bounded by 2N—so resizing is <code className="font-mono text-emerald-300">O(1)</code> amortized. And NEVER overwrite <code className="font-mono">pq-&gt;data</code> directly! Always capture <code className="font-mono text-cyan-300">void **resized = realloc(...)</code> in a temp pointer first; if <code className="font-mono">realloc</code> returns <code className="font-mono">NULL</code>, <code className="font-mono">pq-&gt;data</code> would otherwise leak."
                  </em>
                </p>
                <p>
                  <strong className="text-emerald-400">Abhronila:</strong>{" "}
                  <em>
                    "Sir, what if two ER patients arrive with the exact same priority 8? Will a binary heap serve the earlier arrival first?"
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    "Not automatically—heap swaps can reorder equal keys! To guarantee FIFO fairness on ties, store an incrementing <code className="font-mono text-sky-300">id</code> inside each task and break priority ties inside <code className="font-mono">cmp</code> by favoring the smaller <code className="font-mono">id</code>."
                  </em>
                </p>
                <p>
                  <strong className="text-emerald-400">Debangshu:</strong>{" "}
                  <em>
                    "One last check, Sir: when we call <code className="font-mono text-rose-300">pq_destroy(pq)</code>, is <code className="font-mono">free(pq-&gt;data); free(pq);</code> enough if tasks are still inside?"
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    "Careful! <code className="font-mono">free(pq-&gt;data)</code> only frees the array of pointers, not the heap-allocated structs they point to. Pass an optional <code className="font-mono text-emerald-300">void (*free_item)(void *)</code> callback to <code className="font-mono">pq_destroy</code> so any remaining items are freed cleanly before freeing <code className="font-mono">pq-&gt;data</code>."
                  </em>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE ER TRIAGE / TASK PRIORITY QUEUE SIMULATOR */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            {/* Simulator Header + Comparator Policy Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🏥</span> ER Triage &amp; Dynamic Heap Priority Queue Simulator
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Enqueue tasks with <code className="font-mono text-sky-300">(name, priority)</code>, peek or dequeue in <code className="font-mono text-emerald-300">O(log N)</code>, and watch <code className="font-mono text-amber-300">realloc()</code> double capacity when full.
                </p>
              </div>

              <div className="inline-flex rounded-xl bg-slate-950 p-1 border border-slate-800 text-xs font-mono">
                <button
                  onClick={() => handleModeSwitch("max")}
                  className={`px-3 py-1.5 rounded-lg transition ${
                    pqMode === "max"
                      ? "bg-cyan-500 text-slate-950 font-bold"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Max-PQ (ER Triage)
                </button>
                <button
                  onClick={() => handleModeSwitch("min")}
                  className={`px-3 py-1.5 rounded-lg transition ${
                    pqMode === "min"
                      ? "bg-emerald-500 text-slate-950 font-bold"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Min-PQ (Shortest Job)
                </button>
              </div>
            </div>

            {/* Live Capacity & Realloc Status Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="text-slate-400 text-[11px]">pq-&gt;size</div>
                <div className="text-lg font-bold text-cyan-300">{heap.length}</div>
              </div>
              <div
                className={`p-3 rounded-xl border transition-colors ${
                  alertKind === "resize"
                    ? "bg-amber-950/40 border-amber-400"
                    : "bg-slate-950 border-slate-800"
                }`}
              >
                <div className="text-slate-400 text-[11px]">pq-&gt;capacity</div>
                <div className="text-lg font-bold text-amber-300">
                  {capacity} <span className="text-[11px] font-normal text-slate-400">slots</span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="text-slate-400 text-[11px]">realloc() Doublings</div>
                <div className="text-lg font-bold text-sky-300">{resizeCount}x</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="text-slate-400 text-[11px]">pq_peek() Root</div>
                <div className="text-sm font-bold text-emerald-300 truncate">
                  {heap.length > 0 ? `#${heap[0].id} (Pri ${heap[0].priority})` : "NULL (Empty)"}
                </div>
              </div>
            </div>

            {/* Capacity Utilization Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span>
                  Dynamic Buffer Fill: {heap.length} / {capacity} pointers used (
                  {capacity * 8} bytes on 64-bit)
                </span>
                <span className={heap.length === capacity ? "text-amber-400 font-bold" : "text-slate-400"}>
                  {heap.length === capacity
                    ? "AT CAPACITY — next enqueue triggers 2x realloc()!"
                    : `${capacity - heap.length} free slot(s) before resize`}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    heap.length === capacity
                      ? "bg-gradient-to-r from-amber-500 to-rose-500"
                      : "bg-gradient-to-r from-cyan-500 to-emerald-400"
                  }`}
                  style={{ width: `${Math.min(100, (heap.length / capacity) * 100)}%` }}
                />
              </div>
            </div>

            {/* Interactive Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <input
                type="text"
                value={taskNameInput}
                onChange={(e) => setTaskNameInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleEnqueue();
                }}
                placeholder="Task / Patient (auto)"
                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs sm:text-sm text-cyan-200 focus:outline-none focus:border-cyan-500 w-44 sm:w-48"
              />
              <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5">
                <span className="text-[11px] font-mono text-slate-400">Pri:</span>
                <input
                  type="number"
                  min={1}
                  max={99}
                  value={priorityInput}
                  onChange={(e) => setPriorityInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleEnqueue();
                  }}
                  className="bg-transparent text-xs sm:text-sm text-amber-300 font-mono font-bold w-12 focus:outline-none"
                />
              </div>
              <button
                onClick={handleEnqueue}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-md shadow-cyan-950/50"
              >
                ⬆ Enqueue O(log N)
              </button>
              <button
                onClick={handleBurstEnqueue}
                className="px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/40 font-semibold text-xs sm:text-sm transition"
                title="Enqueue 3 tasks at once to observe capacity doubling"
              >
                ⚡ Burst +3 (Trigger Resize)
              </button>
              <button
                onClick={handlePeek}
                className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition"
              >
                👁 Peek O(1)
              </button>
              <button
                onClick={handleDequeue}
                className="px-3.5 py-2 rounded-xl bg-rose-500/90 hover:bg-rose-400 text-slate-950 font-bold text-xs sm:text-sm transition"
              >
                ⬇ Dequeue Top O(log N)
              </button>
              <button
                onClick={handleEmptyQueue}
                className="px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-300 border border-amber-500/30 text-xs font-semibold transition"
              >
                Empty
              </button>
              <button
                onClick={handleReset}
                className="px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs transition"
              >
                Reset
              </button>
            </div>

            {/* Dual Visualization: Binary Heap Tree + Backing Dynamic Array */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* LEFT: BINARY HEAP TREE */}
              <div className="rounded-2xl border border-cyan-500/30 bg-slate-950/90 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-cyan-300 font-mono">
                      1. Logical Binary Heap Tree
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      {pqMode === "max"
                        ? "Parent priority ≥ Children (Root = Highest Urgency)"
                        : "Parent cost ≤ Children (Root = Lowest Cost)"}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                    Levels: {treeLevels.length}
                  </span>
                </div>

                {heap.length === 0 ? (
                  <div className="p-8 rounded-xl border border-dashed border-rose-500/40 bg-rose-950/15 text-center font-mono text-xs text-rose-300">
                    pq-&gt;size == 0 (Empty Heap). Enqueue a task or test Peek/Dequeue Underflow!
                  </div>
                ) : (
                  <div className="space-y-4 py-2 overflow-x-auto">
                    {treeLevels.map((levelNodes, lvlIdx) => (
                      <div key={lvlIdx} className="space-y-1.5">
                        <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider text-center">
                          Level {lvlIdx}
                        </div>
                        <div className="flex flex-wrap justify-center gap-2.5">
                          {levelNodes.map(({ item, index }) => {
                            const isRoot = index === 0;
                            const isHighlighted = highlightedIndices.includes(index);
                            return (
                              <div
                                key={item.id}
                                className={`px-3 py-2 rounded-xl border font-mono text-xs transition-all duration-200 min-w-[118px] text-center ${
                                  isRoot && alertKind === "peek"
                                    ? "bg-amber-950/60 border-amber-400 shadow-lg shadow-amber-950/50"
                                    : isHighlighted
                                    ? "bg-cyan-950/60 border-cyan-400 shadow-md shadow-cyan-950/60"
                                    : isRoot
                                    ? "bg-emerald-950/40 border-emerald-500/60"
                                    : "bg-slate-900 border-slate-700"
                                }`}
                              >
                                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-0.5">
                                  <span>[{index}]</span>
                                  <span className="text-amber-300 font-bold">Pri {item.priority}</span>
                                </div>
                                <div className="font-sans font-semibold text-white truncate max-w-[120px]">
                                  {item.name}
                                </div>
                                <div className="text-[10px] text-sky-400/80 mt-0.5">
                                  #{item.id} {isRoot ? "• ROOT" : ""}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* RIGHT: BACKING DYNAMIC ARRAY SLOTS */}
              <div className="rounded-2xl border border-amber-500/30 bg-slate-950/90 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-amber-300 font-mono">
                      2. Backing Dynamic Array (<code className="text-cyan-300">void **data</code>)
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      Slots <code className="font-mono">0..{capacity - 1}</code> allocated on heap (doubles when full)
                    </p>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-amber-300">
                    cap = {capacity}
                  </span>
                </div>

                <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                  {Array.from({ length: capacity }, (_, idx) => {
                    const item = idx < heap.length ? heap[idx] : null;
                    const isHighlighted = highlightedIndices.includes(idx);
                    const leftIdx = 2 * idx + 1;
                    const rightIdx = 2 * idx + 2;

                    return (
                      <div
                        key={idx}
                        className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border font-mono text-xs transition-all ${
                          item
                            ? idx === 0 && alertKind === "peek"
                              ? "bg-amber-950/50 border-amber-400"
                              : isHighlighted
                              ? "bg-cyan-950/50 border-cyan-400"
                              : "bg-slate-900 border-slate-700 text-slate-100"
                            : "bg-slate-950/50 border-slate-800/70 border-dashed text-slate-600"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400 shrink-0">
                            data[{idx}]
                          </span>
                          {item ? (
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="text-sky-400 shrink-0">{item.addr}</span>
                              <span className="text-slate-500">→</span>
                              <span className="font-sans font-semibold text-white truncate">
                                #{item.id} {item.name}
                              </span>
                            </div>
                          ) : (
                            <span className="text-slate-600 italic">[ reserved unused slot ]</span>
                          )}
                        </div>

                        {item && (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold">
                              Pri {item.priority}
                            </span>
                            <span className="hidden sm:inline text-[10px] text-slate-500">
                              L:{leftIdx < heap.length ? leftIdx : "—"} R:{rightIdx < heap.length ? rightIdx : "—"}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Served Log + Live C Execution Trace */}
            <div className="grid grid-cols-1 gap-4">
              {servedLog.length > 0 && (
                <div className="bg-slate-950/80 border border-emerald-500/30 rounded-xl p-3.5 flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="text-emerald-400 font-bold">✅ Served Order (Dequeued):</span>
                  {servedLog.map((s, idx) => (
                    <span
                      key={`${s.id}-${idx}`}
                      className="px-2.5 py-1 rounded-lg bg-emerald-950/40 border border-emerald-700/50 text-emerald-200"
                    >
                      #{s.id} {s.name} (Pri {s.priority})
                    </span>
                  ))}
                </div>
              )}

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2 font-mono text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
                  <span
                    className={`px-2.5 py-0.5 rounded border font-bold ${
                      alertKind === "resize"
                        ? "bg-amber-500/20 border-amber-400 text-amber-300"
                        : alertKind === "underflow"
                        ? "bg-rose-500/20 border-rose-400 text-rose-300"
                        : "bg-cyan-500/20 border-cyan-500/40 text-cyan-300"
                    }`}
                  >
                    FRAME: {execTrace.op}
                  </span>
                  <span className="text-sky-300 truncate">{execTrace.cCall}</span>
                </div>

                <ul className="space-y-1 text-slate-300">
                  {execTrace.swapSteps.map((step, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-cyan-500">▸</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-1 text-cyan-200 flex items-start gap-2 font-sans text-xs sm:text-sm">
                  <span>💡</span>
                  <span>{execTrace.summary}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: MECHANICS, CORNER CASES & COMPLEXITY SUMMARY */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>📚</span> Core Mechanics, Corner Cases &amp; Complexity
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1 */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400">1️⃣ Generic Struct + Comparator Pattern</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                By storing <code className="font-mono text-sky-300">void **data</code> and a function pointer <code className="font-mono text-amber-300">PQComparator cmp</code>, a single heap engine works for ER tasks, Dijkstra edges, or Huffman trees.
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-cyan-300 space-y-1">
                <div>typedef int (*PQComparator)(const void *a, const void *b);</div>
                <div>typedef struct &#123; void **data; size_t size, capacity; PQComparator cmp; &#125; PriorityQueue;</div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-amber-400">2️⃣ Safe Capacity Doubling (`realloc`)</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Doubling capacity when <code className="font-mono">size == capacity</code> yields <strong className="text-emerald-300">O(1) amortized</strong> resize cost. Always assign <code className="font-mono">realloc()</code> into a temporary pointer first so <code className="font-mono">pq-&gt;data</code> is never lost on OOM.
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-amber-300 space-y-1">
                <div>void **tmp = realloc(pq-&gt;data, new_cap * sizeof(*(pq-&gt;data)));</div>
                <div>if (!tmp) return 0; // original pq-&gt;data intact</div>
                <div>pq-&gt;data = tmp; pq-&gt;capacity = new_cap;</div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-emerald-400">3️⃣ Enqueue (Sift-Up) &amp; Dequeue (Sift-Down)</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                <strong className="text-cyan-300">Enqueue</strong> appends at <code className="font-mono">data[size++]</code> and swaps upward with <code className="font-mono">(i - 1) / 2</code>. <strong className="text-rose-300">Dequeue</strong> swaps root <code className="font-mono">data[0]</code> with <code className="font-mono">data[--size]</code> and sifts downward to the stronger child (<code className="font-mono">2i+1</code> or <code className="font-mono">2i+2</code>).
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>Swapping pointers (<code className="font-mono">void *</code>) takes O(1) regardless of struct payload size.</li>
                <li>Both paths traverse at most tree height <code className="font-mono">⌊log₂ N⌋</code>.</li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-rose-400">4️⃣ Corner Cases &amp; Memory Safety Traps</h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                <li>
                  <strong>Unsigned <code className="font-mono text-rose-300">size_t</code> underflow:</strong> Guard <code className="font-mono">if (pq-&gt;size == 0) return NULL;</code> before <code className="font-mono">--pq-&gt;size</code>, or <code className="font-mono">0</code> wraps to <code className="font-mono">SIZE_MAX</code>!
                </li>
                <li>
                  <strong>Unchecked right child:</strong> Always check <code className="font-mono">right &lt; pq-&gt;size</code> before calling <code className="font-mono">cmp(data[right], data[left])</code>.
                </li>
                <li>
                  <strong>Destructor ownership:</strong> Pass a <code className="font-mono">free_item</code> callback to <code className="font-mono">pq_destroy()</code> when items are heap-allocated, and <code className="font-mono">NULL</code> if items live on the stack.
                </li>
              </ul>
            </div>
          </div>

          {/* Complexity & Comparison Table */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto">
            <h3 className="text-lg font-bold text-cyan-300 mb-4">Priority Queue Backing Structure Comparison</h3>
            <table className="w-full text-left text-xs sm:text-sm font-mono border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2 pr-4">Backing Structure</th>
                  <th className="py-2 px-4">Enqueue</th>
                  <th className="py-2 px-4">Peek Top</th>
                  <th className="py-2 px-4">Dequeue Top</th>
                  <th className="py-2 pl-4">Growth &amp; Cache</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-slate-300">
                <tr>
                  <td className="py-2.5 pr-4 text-slate-200">Unsorted Dynamic Array</td>
                  <td className="py-2.5 px-4 text-emerald-400">O(1) amort.</td>
                  <td className="py-2.5 px-4 text-rose-400">O(N)</td>
                  <td className="py-2.5 px-4 text-rose-400">O(N)</td>
                  <td className="py-2.5 pl-4">Contiguous; slow dequeue</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-slate-200">Sorted Dynamic Array</td>
                  <td className="py-2.5 px-4 text-rose-400">O(N) shift</td>
                  <td className="py-2.5 px-4 text-emerald-400">O(1)</td>
                  <td className="py-2.5 px-4 text-emerald-400">O(1) (tail)</td>
                  <td className="py-2.5 pl-4">Contiguous; slow enqueue</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-slate-200">Sorted Linked List</td>
                  <td className="py-2.5 px-4 text-rose-400">O(N) walk</td>
                  <td className="py-2.5 px-4 text-emerald-400">O(1)</td>
                  <td className="py-2.5 px-4 text-emerald-400">O(1)</td>
                  <td className="py-2.5 pl-4">Pointer chasing; +8B/node</td>
                </tr>
                <tr className="bg-cyan-950/20">
                  <td className="py-2.5 pr-4 text-cyan-300 font-bold">Dynamic Array Binary Heap</td>
                  <td className="py-2.5 px-4 text-emerald-300 font-bold">O(log N) amort.</td>
                  <td className="py-2.5 px-4 text-emerald-300 font-bold">O(1)</td>
                  <td className="py-2.5 px-4 text-emerald-300 font-bold">O(log N)</td>
                  <td className="py-2.5 pl-4 text-cyan-200">2x realloc; L1-friendly</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 5: RUNNABLE PRODUCTION C IMPLEMENTATION */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <span>🛠️</span> Runnable C Implementation (Generic Dynamic Priority Queue)
          </h2>
          <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="priority_queue_demo.c" />
        </section>

        {/* SECTION 6: 25 PRACTICE & INTERVIEW MCQS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate
            title="Priority Queue & Dynamic Array Heap Mastery (25 Questions)"
            subtitle="Test your grasp of generic void** structs, comparators, realloc() doubling, and O(log N) heap invariants"
            questions={questions}
          />
        </section>

        {/* SECTION 7: PRINTABLE STUDY NOTE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic Note: Generic Priority Queue Struct Backed by Dynamic Array Heap in C"
          />
        </section>

        {/* SECTION 8: MENTOR CARD */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <Teacher
            topicName="Generic Priority Queue in C"
            mentorAdvice="When implementing a generic Priority Queue in C, treat memory ownership as seriously as heap math. Always use a temporary pointer for realloc(), guard size == 0 before decrementing size_t, and give your struct a clean pq_destroy() destructor so zero bytes leak under AddressSanitizer or Valgrind."
          />
        </section>
      </div>
    </>
  );
}
