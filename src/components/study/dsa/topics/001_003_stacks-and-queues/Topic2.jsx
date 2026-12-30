import React, { useEffect, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic2_files/topic2_questions";
import noteText from "./topic2_files/topic2_note.txt?raw";
import demoCode from "./topic2_files/circular_queue_demo.c?raw";
import { allocRandomHeapAddress, attachRandomAddresses } from "../001_002_linked-list-structures/heapAddressUtils";

const LINKED_Q_CODE = `#include <stdio.h>
#include <stdlib.h>

typedef struct QNode {
    int data;
    struct QNode *next;
} QNode;

typedef struct {
    QNode *front; // Dequeue happens here in O(1)
    QNode *rear;  // Enqueue appends here in O(1)
} LinkedQueue;

void enqueueLinked(LinkedQueue *q, int val) {
    QNode *n = (QNode *)malloc(sizeof(*n));
    if (!n) exit(EXIT_FAILURE);
    n->data = val;
    n->next = NULL;
    if (q->rear == NULL) {
        q->front = q->rear = n;
        return;
    }
    q->rear->next = n;
    q->rear = n;
}

int dequeueLinked(LinkedQueue *q) {
    if (q->front == NULL) return -1;
    QNode *temp = q->front;
    int val = temp->data;
    q->front = q->front->next;
    if (q->front == NULL) {
        q->rear = NULL; // CRITICAL: sync rear when queue becomes empty!
    }
    free(temp);
    return val;
}`;

const makeInitialLinkedQueue = () =>
  attachRandomAddresses([{ id: 1, val: 10 }, { id: 2, val: 20 }, { id: 3, val: 30 }], 0x2400);

const MAX = 5;
const EMPTY_SLOTS = [null, null, null, null, null];

export default function Topic2() {
  const sectionRefs = useRef([]);

  // Synchronized Linear vs Circular Queue Simulator State (MAX = 5, slots 0..4)
  const [linSlots, setLinSlots] = useState([10, 20, null, null, null]);
  const [linFront, setLinFront] = useState(0);
  const [linRear, setLinRear] = useState(1);
  const [linAlert, setLinAlert] = useState("active"); // "active" | "false_full" | "true_full" | "underflow"

  const [cirSlots, setCirSlots] = useState([10, 20, null, null, null]);
  const [cirFront, setCirFront] = useState(0);
  const [cirRear, setCirRear] = useState(1);
  const [cirAlert, setCirAlert] = useState("active"); // "active" | "wrapped" | "true_full" | "underflow"

  const [inputValue, setInputValue] = useState("30");
  const [linLog, setLinLog] = useState(
    "Linear Queue ready with [10, 20] at slots 0..1 (front = 0, rear = 1)."
  );
  const [cirLog, setCirLog] = useState(
    "Circular Queue ready with [10, 20] at slots 0..1 (front = 0, rear = 1)."
  );
  const [lqNodes, setLqNodes] = useState(() => makeInitialLinkedQueue());
  const [lqInput, setLqInput] = useState("40");
  const [lqLog, setLqLog] = useState(
    "Linked Queue ready: maintaining BOTH front and rear heap pointers for unbounded O(1) enqueue/dequeue!"
  );

  const handleLinkedEnqueue = () => {
    const val = lqInput.trim() !== "" ? parseInt(lqInput, 10) : Math.floor(Math.random() * 89 + 10);
    if (isNaN(val)) return;
    const addr = allocRandomHeapAddress(new Set(lqNodes.map((n) => n.addr)), 0x2400);
    const newNode = { id: Date.now(), val, addr };
    const next = [...lqNodes, newNode];
    setLqNodes(next);
    setLqInput("");
    setLqLog(
      lqNodes.length === 0
        ? `O(1) Enqueue (Empty): malloc() @ ${addr} (data=${val}); set front = ${addr} AND rear = ${addr}.`
        : `O(1) Enqueue: malloc() @ ${addr} (data=${val}), linked rear(${lqNodes[lqNodes.length - 1].addr})->next = ${addr}, updated rear = ${addr}.`
    );
  };

  const handleLinkedDequeue = () => {
    if (lqNodes.length === 0) {
      setLqLog("Linked Queue Underflow: front == NULL, rear == NULL.");
      return;
    }
    const removed = lqNodes[0];
    const next = lqNodes.slice(1);
    setLqNodes(next);
    setLqLog(
      next.length === 0
        ? `O(1) Dequeue last item (${removed.val} @ ${removed.addr}): freed node, set BOTH front = NULL AND rear = NULL!`
        : `O(1) Dequeue (${removed.val} @ ${removed.addr}): updated front = ${next[0].addr}, rear remains ${next[next.length - 1].addr}, free(${removed.addr}).`
    );
  };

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

  // Helpers
  const cirCount =
    cirFront === -1 ? 0 : ((cirRear - cirFront + MAX) % MAX) + 1;
  const linCount = linFront === -1 ? 0 : linRear - linFront + 1;
  const linWastedCount = linFront > 0 ? linFront : 0;

  const handleEnqueueBoth = () => {
    const parsed =
      inputValue.trim() !== ""
        ? parseInt(inputValue, 10)
        : Math.floor(Math.random() * 89 + 10);
    if (isNaN(parsed)) {
      setLinLog("Enter a valid integer value to enqueue.");
      setCirLog("Enter a valid integer value to enqueue.");
      return;
    }

    // 1. Update Linear Queue
    if (linRear === MAX - 1) {
      if (linFront > 0) {
        setLinAlert("false_full");
        setLinLog(
          `BLOCKED (FALSE FULL)! rear == ${MAX - 1}, so Linear Queue refuses ${parsed} — even though ${linWastedCount} slot(s) before front (${linFront}) sit empty!`
        );
      } else {
        setLinAlert("true_full");
        setLinLog(
          `OVERFLOW (TRUE FULL): front = 0, rear = ${MAX - 1}. All 5 slots are occupied, cannot enqueue ${parsed}.`
        );
      }
    } else {
      const nextLinSlots = [...linSlots];
      let nextFront = linFront;
      let nextRear = linRear;
      if (linFront === -1) {
        nextFront = 0;
        nextRear = 0;
      } else {
        nextRear = linRear + 1;
      }
      nextLinSlots[nextRear] = parsed;
      setLinSlots(nextLinSlots);
      setLinFront(nextFront);
      setLinRear(nextRear);
      setLinAlert("active");
      setLinLog(
        `Enqueued ${parsed} at slot ${nextRear} (rear moved ${linRear} → ${nextRear}).`
      );
    }

    // 2. Update Circular Queue
    const isCirFull = cirFront !== -1 && (cirRear + 1) % MAX === cirFront;
    if (isCirFull) {
      setCirAlert("true_full");
      setCirLog(
        `TRUE FULL (5/5 occupied)! (${cirRear} + 1) % ${MAX} == ${cirFront} == front. No wasted slots anywhere.`
      );
    } else {
      const nextCirSlots = [...cirSlots];
      let nextFront = cirFront;
      let nextRear = cirRear;
      let wrapped = false;
      if (cirFront === -1) {
        nextFront = 0;
        nextRear = 0;
      } else {
        nextRear = (cirRear + 1) % MAX;
        wrapped = cirRear === MAX - 1 && nextRear === 0;
      }
      nextCirSlots[nextRear] = parsed;
      setCirSlots(nextCirSlots);
      setCirFront(nextFront);
      setCirRear(nextRear);
      setCirAlert(wrapped ? "wrapped" : "active");
      setCirLog(
        wrapped
          ? `WRAPPED AROUND! (${cirRear} + 1) % ${MAX} = 0 ≠ front (${nextFront}). Stored ${parsed} in recycled slot 0!`
          : cirFront === -1
          ? `Enqueued ${parsed} into empty ring: front = 0, rear = 0.`
          : `Enqueued ${parsed} at slot ${nextRear} via (${cirRear} + 1) % ${MAX} = ${nextRear}.`
      );
    }

    // Suggest next easy sequential number if user left the default
    setInputValue(String(parsed + 10 <= 99 ? parsed + 10 : Math.floor(Math.random() * 89 + 10)));
  };

  const handleDequeueBoth = () => {
    // 1. Dequeue Linear Queue
    if (linFront === -1) {
      setLinAlert("underflow");
      setLinLog("UNDERFLOW: Linear Queue is empty (front == -1).");
    } else {
      const removed = linSlots[linFront];
      const nextLinSlots = [...linSlots];
      nextLinSlots[linFront] = null;
      if (linFront === linRear) {
        setLinSlots(nextLinSlots);
        setLinFront(-1);
        setLinRear(-1);
        setLinAlert("active");
        setLinLog(
          `Dequeued ${removed} (last item). Reset front = -1, rear = -1.`
        );
      } else {
        const nextFront = linFront + 1;
        setLinSlots(nextLinSlots);
        setLinFront(nextFront);
        setLinAlert("active");
        setLinLog(
          `Dequeued ${removed} from slot ${linFront}. front drifted right (${linFront} → ${nextFront}); slot ${linFront} is now stranded!`
        );
      }
    }

    // 2. Dequeue Circular Queue
    if (cirFront === -1) {
      setCirAlert("underflow");
      setCirLog("UNDERFLOW: Circular Queue is empty (front == -1).");
    } else {
      const removed = cirSlots[cirFront];
      const nextCirSlots = [...cirSlots];
      nextCirSlots[cirFront] = null;
      if (cirFront === cirRear) {
        setCirSlots(nextCirSlots);
        setCirFront(-1);
        setCirRear(-1);
        setCirAlert("active");
        setCirLog(
          `Dequeued ${removed} (front == rear). Reset front = -1, rear = -1.`
        );
      } else {
        const nextFront = (cirFront + 1) % MAX;
        const wrappedFront = cirFront === MAX - 1 && nextFront === 0;
        setCirSlots(nextCirSlots);
        setCirFront(nextFront);
        setCirAlert(wrappedFront ? "wrapped" : "active");
        setCirLog(
          wrappedFront
            ? `Dequeued ${removed} from slot ${cirFront}. front WRAPPED (${cirFront} + 1) % ${MAX} = 0!`
            : `Dequeued ${removed} from slot ${cirFront}. front = (${cirFront} + 1) % ${MAX} = ${nextFront}. Slot ${cirFront} stays reusable!`
        );
      }
    }
  };

  const handleLoadDriftPreset = () => {
    // Classic scenario: Enqueue 10, 20, 30 -> Dequeue 10, 20 -> Enqueue 40, 50
    const preset = [null, null, 30, 40, 50];
    setLinSlots(preset);
    setLinFront(2);
    setLinRear(4);
    setLinAlert("active");

    setCirSlots(preset);
    setCirFront(2);
    setCirRear(4);
    setCirAlert("active");

    setInputValue("60");
    setLinLog(
      "Drift Trap Loaded: slots 0 & 1 are empty (front = 2, rear = 4). Now click Enqueue (+) to insert 60!"
    );
    setCirLog(
      "Drift Trap Loaded: slots 0 & 1 are free (front = 2, rear = 4). Click Enqueue (+) to watch (4 + 1) % 5 wrap to slot 0!"
    );
  };

  const handleResetBoth = () => {
    setLinSlots([...EMPTY_SLOTS]);
    setLinFront(-1);
    setLinRear(-1);
    setLinAlert("active");

    setCirSlots([...EMPTY_SLOTS]);
    setCirFront(-1);
    setCirRear(-1);
    setCirAlert("active");

    setInputValue("10");
    setLinLog("Both queues cleared (front = -1, rear = -1).");
    setCirLog("Both queues cleared (front = -1, rear = -1).");
  };

  // Ring coordinates for the 5-slot Circular Ring SVG (slots 0..4 clockwise from top)
  const ringCoords = [0, 1, 2, 3, 4].map((idx) => {
    const angle = (-90 + idx * 72) * (Math.PI / 180);
    return {
      idx,
      cx: 110 + 74 * Math.cos(angle),
      cy: 110 + 74 * Math.sin(angle),
    };
  });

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
        {/* SECTION 1: HEADER */}
        <header ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg">
            <span>🔄</span>
            <span>DSA Module 001_003 · Topic 2</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Queue ADT &amp; The Shifting Dilemma: Why Linear Array Queues Waste Space &amp; How Circular Queue Modulo Math ((rear + 1) % MAX) Solves It
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Discover why a straight-line array queue gets trapped in a &ldquo;false-full&rdquo; dead end, why shifting elements left breaks O(1) speed, and how bending indices into a modulo ring fixes everything cleanly.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">Course: DSA-C-101</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">Coder &amp; AccoTax (Barrackpore Lab)</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">Mentor: Sukanta Hui</span>
          </div>
        </header>

        {/* SECTION 2: TEACHER'S DESK & ANALOGY */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                🪑
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher&apos;s Desk: The 5-Chair Bench vs. The 5-Seat Round Table
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Plain-English Intuition &amp; Barrackpore Lab Discussion
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-cyan-400 font-bold">1. The Straight Bench Trap (Rightward Drift)</div>
                <p className="leading-relaxed">
                  Imagine 5 numbered waiting chairs (<code className="text-cyan-300 font-mono">0..4</code>) at a ticket window. Customers sit at <code className="text-amber-300 font-mono">rear</code> and leave from <code className="text-emerald-300 font-mono">front</code>. Once customers in chairs <code className="font-mono">0</code> and <code className="font-mono">1</code> leave and <code className="font-mono">rear</code> reaches chair <code className="font-mono">4</code>, a naive straight bench yells <strong>&ldquo;FULL!&rdquo;</strong> even though chairs <code className="font-mono">0</code> and <code className="font-mono">1</code> are empty!
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-rose-400 font-bold">2. The Shifting Dilemma (O(N) Penalty)</div>
                <p className="leading-relaxed">
                  &ldquo;Why not make everyone slide one chair left whenever someone leaves?&rdquo; That recovers the empty space, <strong>but</strong> now every single <code className="text-rose-300 font-mono">dequeue()</code> forces up to <code className="font-mono">N - 1</code> array shifts! For 1 million items, removing 1 item copies 999,999 elements—destroying <code className="text-emerald-300 font-mono">O(1)</code> speed.
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-emerald-400 font-bold">3. The Round Table Fix ((rear + 1) % MAX)</div>
                <p className="leading-relaxed">
                  Instead of shifting people, <strong>bend the 5 chairs into a circle</strong>! Chair <code className="font-mono">4</code> sits right next to chair <code className="font-mono">0</code>. Using <code className="text-emerald-300 font-mono">(rear + 1) % 5</code>, after <code className="font-mono">4</code> comes <code className="font-mono">(4 + 1) % 5 = 0</code>. Zero shifting, zero wasted slots, and strictly <code className="text-cyan-300 font-mono">O(1)</code>!
                </p>
              </div>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
              <h3 className="text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base">
                <span>💬</span> Barrackpore Lab Classroom Discussion
              </h3>
              <div className="space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300">
                <p>
                  <strong className="text-emerald-400">Swadeep:</strong> <em>&ldquo;Sir, my 5-element array queue only holds 2 numbers right now at indices 3 and 4, yet <code className="text-rose-300 font-mono">enqueue()</code> says Queue Overflow!&rdquo;</em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong> <em>&ldquo;That is <strong>Rightward Drift</strong> (a False Full). Your linear check <code className="font-mono">rear == MAX - 1</code> only looks at the right wall. It completely forgot that indices 0, 1, and 2 were already vacated by <code className="font-mono">dequeue()</code>!&rdquo;</em>
                </p>
                <p>
                  <strong className="text-amber-300">Abhronila:</strong> <em>&ldquo;Can&apos;t I just write a <code className="font-mono">for</code> loop inside <code className="font-mono">dequeue()</code> to shift <code className="font-mono">arr[i] = arr[i + 1]</code> so <code className="font-mono">front</code> stays at 0?&rdquo;</em>
                </p>
                <p>
                  <strong className="text-sky-300">Tuhina:</strong> <em>&ldquo;Wait—if we do that, <code className="font-mono">dequeue()</code> becomes <code className="text-rose-300 font-mono">O(N)</code> instead of <code className="text-emerald-300 font-mono">O(1)</code>! Imagine shifting 50,000 print jobs every time one page prints!&rdquo;</em>
                </p>
                <p>
                  <strong className="text-purple-300">Debangshu:</strong> <em>&ldquo;Aha! So instead of moving the data backward, we move the <code className="text-cyan-300 font-mono">rear</code> and <code className="text-emerald-300 font-mono">front</code> pointers forward around a circle with <code className="text-amber-300 font-mono">(index + 1) % MAX</code>!&rdquo;</em>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: LINEAR QUEUE DRIFT VS CIRCULAR QUEUE MODULO SIMULATOR */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🧪</span> Linear Queue Drift vs. Circular Queue Modulo Simulator
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Run the exact same <code className="text-cyan-300 font-mono">Enqueue</code> and <code className="text-amber-300 font-mono">Dequeue</code> actions on both 5-slot arrays (<code className="font-mono">0..4</code>) side by side.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-sky-300">
                  MAX = <strong className="text-white">5</strong>
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-rose-300">
                  Linear Used: <strong className="text-white">{linCount}/5</strong>
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-emerald-300">
                  Circular Used: <strong className="text-white">{cirCount}/5</strong>
                </span>
              </div>
            </div>

            {/* Synchronized Controls */}
            <div className="flex flex-wrap items-center gap-3 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Val"
                className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-24"
              />
              <button
                onClick={handleEnqueueBoth}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow"
              >
                + Enqueue Both
              </button>
              <button
                onClick={handleDequeueBoth}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow"
              >
                − Dequeue Both
              </button>
              <button
                onClick={handleLoadDriftPreset}
                className="px-4 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-200 border border-rose-600/70 font-semibold text-xs sm:text-sm transition"
              >
                ⚡ Load False-Full Trap (front=2, rear=4)
              </button>
              <button
                onClick={handleResetBoth}
                className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm border border-slate-700 transition ml-auto"
              >
                Reset Both
              </button>
            </div>

            {/* Side-by-Side Comparison Panels */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* PANEL A: LINEAR ARRAY QUEUE */}
              <div
                className={`rounded-2xl border p-5 space-y-4 transition-colors ${
                  linAlert === "false_full"
                    ? "bg-rose-950/20 border-rose-500/70"
                    : "bg-slate-950/90 border-slate-800"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-rose-300">
                      1. Linear Array Queue (No Wrap)
                    </h3>
                    <p className="text-[11px] font-mono text-slate-400">
                      Full check: <code className="text-rose-300">rear == 4</code> · Next: <code className="text-slate-300">rear + 1</code>
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold border ${
                      linAlert === "false_full"
                        ? "bg-rose-500/20 border-rose-400 text-rose-300 animate-pulse"
                        : linAlert === "true_full"
                        ? "bg-amber-500/20 border-amber-400 text-amber-300"
                        : "bg-slate-900 border-slate-700 text-slate-300"
                    }`}
                  >
                    {linAlert === "false_full"
                      ? `FALSE FULL! (${linWastedCount} wasted)`
                      : linRear === MAX - 1 && linFront > 0
                      ? `AT WALL (${linWastedCount} wasted)`
                      : linRear === MAX - 1 && linFront === 0
                      ? "FULL (5/5)"
                      : linFront === -1
                      ? "EMPTY"
                      : "ACTIVE"}
                  </span>
                </div>

                {/* 5 Linear Slots */}
                <div className="grid grid-cols-5 gap-2 pt-2">
                  {linSlots.map((val, idx) => {
                    const isFront = idx === linFront;
                    const isRear = idx === linRear;
                    const isWasted = linFront > 0 && idx < linFront;
                    const isOccupied = val !== null;

                    return (
                      <div key={idx} className="flex flex-col items-center gap-1.5">
                        {/* Badges above cell */}
                        <div className="h-5 flex items-center justify-center gap-1">
                          {isFront && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-[10px] font-mono font-bold">
                              F
                            </span>
                          )}
                          {isRear && (
                            <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[10px] font-mono font-bold">
                              R
                            </span>
                          )}
                        </div>

                        {/* Memory Box */}
                        <div
                          className={`w-full h-16 rounded-xl border flex flex-col items-center justify-center transition-all ${
                            isWasted
                              ? "bg-rose-950/30 border-rose-500/40 border-dashed"
                              : isOccupied
                              ? "bg-slate-900 border-sky-500/50 shadow"
                              : "bg-slate-900/40 border-slate-800"
                          }`}
                        >
                          <span
                            className={`text-sm sm:text-base font-bold font-mono ${
                              isWasted
                                ? "text-rose-400/80 text-[10px]"
                                : isOccupied
                                ? "text-white"
                                : "text-slate-600"
                            }`}
                          >
                            {isWasted ? "WASTED" : isOccupied ? val : "—"}
                          </span>
                        </div>

                        <span className="text-[10px] font-mono text-slate-400">
                          [{idx}]
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Linear Pointer & Narration */}
                <div className="flex items-center justify-between text-xs font-mono bg-slate-900/80 rounded-lg px-3 py-2 border border-slate-800">
                  <span className="text-emerald-300">front = {linFront}</span>
                  <span className="text-cyan-300">rear = {linRear}</span>
                  <span className="text-rose-300">wasted = {linWastedCount}</span>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs font-mono text-rose-200 min-h-[54px] flex items-center">
                  {linLog}
                </div>
              </div>

              {/* PANEL B: CIRCULAR MODULO QUEUE */}
              <div
                className={`rounded-2xl border p-5 space-y-4 transition-colors ${
                  cirAlert === "wrapped"
                    ? "bg-emerald-950/20 border-emerald-500/70"
                    : "bg-slate-950/90 border-slate-800"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-emerald-300">
                      2. Circular Queue (Modulo Ring)
                    </h3>
                    <p className="text-[11px] font-mono text-slate-400">
                      Full check: <code className="text-emerald-300">(rear + 1) % 5 == front</code>
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold border ${
                      cirAlert === "wrapped"
                        ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                        : cirAlert === "true_full"
                        ? "bg-amber-500/20 border-amber-400 text-amber-300"
                        : "bg-slate-900 border-slate-700 text-slate-300"
                    }`}
                  >
                    {cirAlert === "wrapped"
                      ? "WRAPPED AROUND!"
                      : cirCount === MAX
                      ? "TRUE FULL (5/5)"
                      : cirFront === -1
                      ? "EMPTY"
                      : `ACTIVE (${cirCount}/5)`}
                  </span>
                </div>

                {/* 5 Circular Slots (Flat View + Wrap Indicator) */}
                <div className="grid grid-cols-5 gap-2 pt-2">
                  {cirSlots.map((val, idx) => {
                    const isFront = idx === cirFront;
                    const isRear = idx === cirRear;
                    const isOccupied = val !== null;
                    const isJustWrapped = cirAlert === "wrapped" && isRear && idx === 0;

                    return (
                      <div key={idx} className="flex flex-col items-center gap-1.5">
                        <div className="h-5 flex items-center justify-center gap-1">
                          {isFront && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-[10px] font-mono font-bold">
                              F
                            </span>
                          )}
                          {isRear && (
                            <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[10px] font-mono font-bold">
                              R
                            </span>
                          )}
                        </div>

                        <div
                          className={`w-full h-16 rounded-xl border flex flex-col items-center justify-center transition-all ${
                            isJustWrapped
                              ? "bg-emerald-950/60 border-emerald-400 shadow-lg shadow-emerald-950/80 scale-105"
                              : isOccupied
                              ? "bg-slate-900 border-emerald-500/50 shadow"
                              : "bg-slate-900/40 border-slate-800"
                          }`}
                        >
                          <span
                            className={`text-sm sm:text-base font-bold font-mono ${
                              isOccupied ? "text-white" : "text-slate-600"
                            }`}
                          >
                            {isOccupied ? val : "—"}
                          </span>
                        </div>

                        <span className="text-[10px] font-mono text-slate-400">
                          [{idx}]
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Live Modulo Formula + Ring SVG */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center bg-slate-900/70 rounded-xl p-3 border border-slate-800">
                  <div className="sm:col-span-7 space-y-1.5 text-xs font-mono">
                    <div className="flex items-center gap-3">
                      <span className="text-emerald-300">front = {cirFront}</span>
                      <span className="text-cyan-300">rear = {cirRear}</span>
                    </div>
                    <div className="text-slate-300">
                      Next enqueue slot:{" "}
                      <span className="text-amber-300 font-bold">
                        {cirFront === -1
                          ? "0 (first item)"
                          : `(${cirRear} + 1) % 5 = ${(cirRear + 1) % MAX}`}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {cirFront === -1
                        ? "Ring is empty."
                        : (cirRear + 1) % MAX === cirFront
                        ? `(${cirRear} + 1) % 5 == front (${cirFront}) → True Full!`
                        : `Slot ${(cirRear + 1) % MAX} != front (${cirFront}) → Space available!`}
                    </div>
                  </div>

                  {/* Compact SVG Ring Buffer Diagram */}
                  <div className="sm:col-span-5 flex justify-center">
                    <svg viewBox="0 0 220 220" className="w-32 h-32">
                      <circle
                        cx="110"
                        cy="110"
                        r="74"
                        fill="none"
                        stroke="#1e293b"
                        strokeWidth="2"
                        strokeDasharray="5 4"
                      />
                      <text
                        x="110"
                        y="106"
                        textAnchor="middle"
                        fill="#94a3b8"
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        Ring Buffer
                      </text>
                      <text
                        x="110"
                        y="122"
                        textAnchor="middle"
                        fill="#34d399"
                        fontSize="11"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        % 5
                      </text>
                      {ringCoords.map((pt) => {
                        const val = cirSlots[pt.idx];
                        const isF = pt.idx === cirFront;
                        const isR = pt.idx === cirRear;
                        const strokeColor = isF && isR
                          ? "#a78bfa"
                          : isF
                          ? "#34d399"
                          : isR
                          ? "#22d3ee"
                          : val !== null
                          ? "#0284c7"
                          : "#334155";
                        const fillColor = val !== null ? "#0f172a" : "#020617";

                        return (
                          <g key={pt.idx}>
                            <circle
                              cx={pt.cx}
                              cy={pt.cy}
                              r="20"
                              fill={fillColor}
                              stroke={strokeColor}
                              strokeWidth={isF || isR ? "3" : "1.5"}
                            />
                            <text
                              x={pt.cx}
                              y={pt.cy + 3}
                              textAnchor="middle"
                              fill={val !== null ? "#f8fafc" : "#475569"}
                              fontSize="11"
                              fontWeight="bold"
                              fontFamily="monospace"
                            >
                              {val !== null ? val : `[${pt.idx}]`}
                            </text>
                            {(isF || isR) && (
                              <text
                                x={pt.cx}
                                y={pt.cy - 24}
                                textAnchor="middle"
                                fill={isF ? "#34d399" : "#22d3ee"}
                                fontSize="9"
                                fontWeight="bold"
                                fontFamily="monospace"
                              >
                                {isF && isR ? "F,R" : isF ? "F" : "R"}
                              </text>
                            )}
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs font-mono text-emerald-200 min-h-[54px] flex items-center">
                  {cirLog}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3B: LINKED-LIST QUEUE (FRONT & REAR POINTERS) */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <div className="bg-slate-900/90 border border-sky-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl font-bold text-sky-300 flex items-center gap-2">
                  <span>🔗</span> Dynamic Linked-List Queue (<code className="font-mono text-emerald-300">front</code> &amp; <code className="font-mono text-cyan-300">rear</code> Heap Pointers)
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Unlike fixed-size circular arrays, a linked queue grows dynamically on the heap with zero wasted capacity while keeping both operations O(1).
                </p>
              </div>
              <div className="flex gap-2 text-xs font-mono">
                <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-emerald-300">
                  front = <strong>{lqNodes.length ? lqNodes[0].addr : "NULL"}</strong>
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-cyan-300">
                  rear = <strong>{lqNodes.length ? lqNodes[lqNodes.length - 1].addr : "NULL"}</strong>
                </span>
              </div>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 overflow-x-auto">
              <div className="flex flex-wrap items-center gap-2.5 min-h-[96px]">
                <div className="px-3 py-2 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-center min-w-[82px]">
                  <div className="text-[9px] font-mono text-emerald-300 font-bold">FRONT ptr</div>
                  <div className="text-xs font-mono font-bold text-white">{lqNodes.length ? lqNodes[0].addr : "NULL"}</div>
                </div>
                <span className="text-sky-400 font-bold">→</span>

                {lqNodes.length === 0 ? (
                  <span className="text-xs font-mono text-rose-400">NULL (Empty Linked Queue)</span>
                ) : (
                  lqNodes.map((node, idx) => {
                    const nextAddr = idx < lqNodes.length - 1 ? lqNodes[idx + 1].addr : "NULL";
                    return (
                      <React.Fragment key={node.id}>
                        <div className="rounded-xl border border-slate-700 bg-slate-900 overflow-hidden font-mono text-xs min-w-[120px]">
                          <div className="px-2.5 py-0.5 bg-slate-950 border-b border-slate-800 text-[9px] text-cyan-400 font-bold flex justify-between">
                            <span>@ {node.addr}</span>
                            {idx === 0 && <span className="text-emerald-300">F</span>}
                            {idx === lqNodes.length - 1 && <span className="text-cyan-300">R</span>}
                          </div>
                          <div className="flex items-stretch">
                            <div className="px-3 py-1.5 border-r border-slate-800 font-bold text-white">{node.val}</div>
                            <div className={`px-2.5 py-1.5 text-[10px] ${nextAddr === "NULL" ? "text-rose-400 font-bold" : "text-sky-300"}`}>
                              {nextAddr}
                            </div>
                          </div>
                        </div>
                        <span className="text-cyan-500 font-bold">→</span>
                      </React.Fragment>
                    );
                  })
                )}

                {lqNodes.length > 0 && (
                  <>
                    <span className="px-2 py-1 rounded bg-slate-900 border border-rose-500/40 text-rose-400 font-mono text-xs font-bold">NULL</span>
                    <span className="text-slate-600 font-mono text-xs">←</span>
                  </>
                )}

                <div className="px-3 py-2 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-center min-w-[82px]">
                  <div className="text-[9px] font-mono text-cyan-300 font-bold">REAR ptr</div>
                  <div className="text-xs font-mono font-bold text-white">{lqNodes.length ? lqNodes[lqNodes.length - 1].addr : "NULL"}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <input
                type="number"
                value={lqInput}
                onChange={(e) => setLqInput(e.target.value)}
                placeholder="Val"
                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 font-mono w-24"
              />
              <button
                type="button"
                onClick={handleLinkedEnqueue}
                className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs sm:text-sm cursor-pointer"
              >
                + Enqueue Rear O(1)
              </button>
              <button
                type="button"
                onClick={handleLinkedDequeue}
                className="px-3.5 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-200 border border-rose-700 font-bold text-xs sm:text-sm cursor-pointer"
              >
                - Dequeue Front O(1)
              </button>
              <button
                type="button"
                onClick={() => {
                  const fresh = makeInitialLinkedQueue();
                  setLqNodes(fresh);
                  setLqLog(`Reset Linked Queue: front = ${fresh[0].addr}, rear = ${fresh[fresh.length - 1].addr}.`);
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 border border-slate-800 text-xs sm:text-sm cursor-pointer"
              >
                Reset
              </button>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs font-mono text-sky-300">
              {lqLog}
            </div>

            <EditableCCodeBlock code={LINKED_Q_CODE} initialCode={LINKED_Q_CODE} title="linked_list_queue_front_rear.c" />
          </div>
        </section>

        {/* SECTION 4: STEP-BY-STEP MECHANICS, TRAPS & COMPLEXITY */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>📚</span> Step-by-Step Mechanics &amp; Common Mistakes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400">1️⃣ Circular Enqueue &amp; Dequeue Logic</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                With sentinel initialization (<code className="font-mono text-emerald-300">front = -1, rear = -1</code>), all <code className="font-mono">MAX</code> slots remain usable. Both indices advance via <code className="font-mono text-amber-300">(idx + 1) % MAX</code>.
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 space-y-1">
                <div>// Full: (rear + 1) % MAX == front</div>
                <div>// Enqueue advance: rear = (rear + 1) % MAX;</div>
                <div>// Dequeue advance: front = (front + 1) % MAX;</div>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-400">2️⃣ Three Ways to Distinguish Empty vs. Full</h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                <li><strong>Sentinel <code className="font-mono text-cyan-300">-1</code> (Used Here):</strong> Empty when <code className="font-mono">front == -1</code>; holds all <code className="font-mono">MAX</code> items.</li>
                <li><strong>Sacrifice 1 Slot:</strong> Start at <code className="font-mono">front = 0, rear = 0</code>; Empty is <code className="font-mono">front == rear</code>, holds <code className="font-mono">MAX - 1</code> items.</li>
                <li><strong>Explicit <code className="font-mono text-emerald-300">size</code> Counter:</strong> Empty is <code className="font-mono">size == 0</code>, Full is <code className="font-mono">size == MAX</code>.</li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-amber-400">3️⃣ Wrap-Safe Count &amp; Traversal</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Once <code className="font-mono">rear</code> wraps before <code className="font-mono">front</code> (e.g., <code className="font-mono">front = 3, rear = 1</code>), <code className="font-mono text-rose-300">rear - front + 1</code> gives a negative number! Always add <code className="font-mono">MAX</code> first:
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-sky-300">
                count = (rear - front + MAX) % MAX + 1;
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-rose-400">4️⃣ Beginner Traps to Avoid</h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                <li><strong>Checking <code className="font-mono text-rose-300">rear == MAX - 1</code>:</strong> Disables wrap-around and recreates False Full.</li>
                <li><strong>Forgetting <code className="font-mono text-rose-300">front == rear</code> reset:</strong> Removing the last item must reset both indices to <code className="font-mono">-1</code>.</li>
                <li><strong>Printing <code className="font-mono text-rose-300">for (i = front; i &lt;= rear; i++)</code>:</strong> Misses wrapped items; walk with <code className="font-mono">i = (i + 1) % MAX</code> instead.</li>
              </ul>
            </div>
          </div>

          {/* Complexity Summary Table */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto">
            <h3 className="text-lg font-bold text-emerald-300 mb-4">
              ⏱️ Complexity &amp; Space Efficiency Summary
            </h3>
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-mono">
              <thead>
                <tr className="border-b border-slate-700 text-slate-400">
                  <th className="py-2.5 pr-4">Implementation</th>
                  <th className="py-2.5 pr-4">enqueue()</th>
                  <th className="py-2.5 pr-4">dequeue()</th>
                  <th className="py-2.5 pr-4">peek()</th>
                  <th className="py-2.5">Space Behavior</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-200">
                <tr>
                  <td className="py-2.5 pr-4 text-rose-300">Linear Array (No Shift)</td>
                  <td className="py-2.5 pr-4 text-emerald-300">O(1)</td>
                  <td className="py-2.5 pr-4 text-emerald-300">O(1)</td>
                  <td className="py-2.5 pr-4 text-emerald-300">O(1)</td>
                  <td className="py-2.5 text-rose-400">Wastes slots (False Full)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-amber-300">Linear Array (Shift on Dequeue)</td>
                  <td className="py-2.5 pr-4 text-emerald-300">O(1)</td>
                  <td className="py-2.5 pr-4 text-rose-400">O(N)</td>
                  <td className="py-2.5 pr-4 text-emerald-300">O(1)</td>
                  <td className="py-2.5 text-slate-300">Reuses slots, slow dequeue</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-cyan-300 font-bold">Circular Array (Modulo)</td>
                  <td className="py-2.5 pr-4 text-emerald-300 font-bold">O(1)</td>
                  <td className="py-2.5 pr-4 text-emerald-300 font-bold">O(1)</td>
                  <td className="py-2.5 pr-4 text-emerald-300 font-bold">O(1)</td>
                  <td className="py-2.5 text-emerald-300 font-bold">Zero wasted slots</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-sky-300 font-bold">Linked Queue (front + rear ptrs)</td>
                  <td className="py-2.5 pr-4 text-emerald-300 font-bold">O(1)</td>
                  <td className="py-2.5 pr-4 text-emerald-300 font-bold">O(1)</td>
                  <td className="py-2.5 pr-4 text-emerald-300 font-bold">O(1)</td>
                  <td className="py-2.5 text-sky-300 font-bold">Unbounded; +8B next ptr/node</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 5: CODE DEMO */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <span>🛠️</span> Runnable C Implementation (Linear Drift vs. Circular Modulo)
          </h2>
          <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="circular_queue_demo.c" />
        </section>

        {/* SECTION 6: FAQS / MCQS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate questions={questions} />
        </section>

        {/* SECTION 7: PRINTABLE NOTE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic Note: Queue ADT, The Shifting Dilemma & Circular Queue Modulo Math"
          />
        </section>

        {/* SECTION 8: MENTOR CARD */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <Teacher />
        </section>
      </div>
    </>
  );
}
