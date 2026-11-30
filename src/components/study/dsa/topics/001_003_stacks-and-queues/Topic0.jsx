import React, { useEffect, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic0_files/topic0_questions";
import noteText from "./topic0_files/topic0_note.txt?raw";
import demoCode from "./topic0_files/stack_adt_demo.c?raw";

const MAX_CAP = 5;

const INITIAL_ARRAY_SLOTS = [10, 20, 30, null, null];
const INITIAL_TOP = 2;

const INITIAL_LINKED_NODES = [
  { id: 3, val: 30, addr: "0x1A30" },
  { id: 2, val: 20, addr: "0x1A18" },
  { id: 1, val: 10, addr: "0x1A00" },
];

function makeHexAddr(counter) {
  const num = 0x1a00 + counter * 0x18;
  return `0x${num.toString(16).toUpperCase()}`;
}

export default function Topic0() {
  const sectionRefs = useRef([]);

  // Mode Switcher: "compare" | "array" | "linked"
  const [viewMode, setViewMode] = useState("compare");
  const [inputValue, setInputValue] = useState("");
  const [addrCounter, setAddrCounter] = useState(4);

  // Array Stack State (Fixed capacity = MAX_CAP, top starts at -1 when empty)
  const [arrSlots, setArrSlots] = useState(INITIAL_ARRAY_SLOTS);
  const [arrTop, setArrTop] = useState(INITIAL_TOP);
  const [arrAlert, setArrAlert] = useState(null); // null | "overflow" | "underflow" | "peek" | "push" | "pop"

  // Linked List Stack State (head is index 0 of linkedNodes)
  const [linkedNodes, setLinkedNodes] = useState(INITIAL_LINKED_NODES);
  const [linkedAlert, setLinkedAlert] = useState(null); // null | "underflow" | "peek" | "push" | "pop"

  // Live Operation Frame & Narration
  const [lastFrame, setLastFrame] = useState({
    op: "READY",
    val: "30",
    arrayTrace: "top = 2 -> data[2] = 30 (3 of 5 slots active)",
    linkedTrace: "head -> [30 | 0x1A18] -> [20 | 0x1A00] -> [10 | NULL]",
    message:
      "Both stacks currently hold [10, 20, 30] with 30 on top. Try Pushing until Array hits Overflow (5 items), or Popping down to Underflow!",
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

  const resolveInputValue = () => {
    if (inputValue.trim() !== "") {
      const parsed = parseInt(inputValue, 10);
      if (!isNaN(parsed)) return parsed;
    }
    return Math.floor(Math.random() * 89 + 10);
  };

  const handlePush = () => {
    const val = resolveInputValue();
    setInputValue("");

    const runArray = viewMode === "compare" || viewMode === "array";
    const runLinked = viewMode === "compare" || viewMode === "linked";

    let arrayTrace = "Not active in Linked-only view";
    let linkedTrace = "Not active in Array-only view";
    let arrayOverflowed = false;

    if (runArray) {
      if (arrTop === MAX_CAP - 1) {
        arrayOverflowed = true;
        setArrAlert("overflow");
        arrayTrace = `OVERFLOW GUARD! top (${arrTop}) == MAX_CAP - 1 (${MAX_CAP - 1}). Push(${val}) rejected.`;
      } else {
        const nextTop = arrTop + 1;
        const nextSlots = [...arrSlots];
        nextSlots[nextTop] = val;
        setArrSlots(nextSlots);
        setArrTop(nextTop);
        setArrAlert("push");
        arrayTrace = `data[++top] = ${val}  // top moved ${arrTop} -> ${nextTop}`;
      }
    }

    if (runLinked) {
      const newAddr = makeHexAddr(addrCounter);
      setAddrCounter((c) => c + 1);
      const oldHeadAddr = linkedNodes.length > 0 ? linkedNodes[0].addr : "NULL";
      const newNode = { id: Date.now() + Math.random(), val, addr: newAddr };
      setLinkedNodes((prev) => [newNode, ...prev]);
      setLinkedAlert("push");
      linkedTrace = `malloc(${newAddr}) -> newNode->next = ${oldHeadAddr}; head = ${newAddr}`;
    }

    let summary = "";
    if (viewMode === "compare") {
      summary = arrayOverflowed
        ? `Notice the contrast! Array Stack blocked ${val} (OVERFLOW at MAX_CAP=${MAX_CAP}), while Linked List Stack allocated a new heap node and pushed ${val} at head!`
        : `Pushed ${val} onto both stacks in O(1): Array incremented top to ${arrTop + 1}, Linked List prepended new head node.`;
    } else if (viewMode === "array") {
      summary = arrayOverflowed
        ? `Array Stack OVERFLOW! top == ${MAX_CAP - 1}, so ${val} cannot be pushed without exceeding MAX_CAP.`
        : `Array Push(${val}): Pre-incremented top to ${arrTop + 1} and wrote data[${arrTop + 1}] = ${val}.`;
    } else {
      summary = `Linked Push(${val}): Allocated node on heap, linked newNode->next to old head, and updated head.`;
    }

    setLastFrame({
      op: arrayOverflowed && viewMode === "array" ? "OVERFLOW" : "PUSH",
      val: String(val),
      arrayTrace,
      linkedTrace,
      message: summary,
    });
  };

  const handlePop = () => {
    const runArray = viewMode === "compare" || viewMode === "array";
    const runLinked = viewMode === "compare" || viewMode === "linked";

    let arrayTrace = "Not active in Linked-only view";
    let linkedTrace = "Not active in Array-only view";
    let arrPopped = null;
    let linkedPopped = null;
    let arrUnderflow = false;
    let linkedUnderflow = false;

    if (runArray) {
      if (arrTop === -1) {
        arrUnderflow = true;
        setArrAlert("underflow");
        arrayTrace = "UNDERFLOW GUARD! top == -1 (empty). Cannot pop.";
      } else {
        arrPopped = arrSlots[arrTop];
        const nextTop = arrTop - 1;
        setArrTop(nextTop);
        setArrAlert("pop");
        arrayTrace = `val = data[top--] -> returned ${arrPopped}; top moved ${arrTop} -> ${nextTop} (slot becomes inactive)`;
      }
    }

    if (runLinked) {
      if (linkedNodes.length === 0) {
        linkedUnderflow = true;
        setLinkedAlert("underflow");
        linkedTrace = "UNDERFLOW GUARD! head == NULL (empty). Cannot pop.";
      } else {
        const topNode = linkedNodes[0];
        linkedPopped = topNode.val;
        const nextHeadAddr = linkedNodes.length > 1 ? linkedNodes[1].addr : "NULL";
        setLinkedNodes((prev) => prev.slice(1));
        setLinkedAlert("pop");
        linkedTrace = `temp = head (${topNode.addr}); head = ${nextHeadAddr}; free(temp); // popped ${linkedPopped}`;
      }
    }

    let summary = "";
    if (viewMode === "compare") {
      if (arrUnderflow && linkedUnderflow) {
        summary = "UNDERFLOW on both stacks! top == -1 and head == NULL, so Pop is safely blocked.";
      } else if (arrUnderflow && linkedPopped !== null) {
        summary = `Array Stack hit UNDERFLOW (top == -1), while Linked List Stack popped ${linkedPopped} and called free().`;
      } else {
        summary = `Popped in O(1): Array returned ${arrPopped} (top is now ${arrTop - 1}); Linked List unlinked & freed node ${linkedPopped}.`;
      }
    } else if (viewMode === "array") {
      summary = arrUnderflow
        ? "Array Stack UNDERFLOW! top == -1 means zero active items."
        : `Array Pop() returned ${arrPopped}. Note how ${arrPopped} still lingers in data[${arrTop}] until overwritten—only top moved down!`;
    } else {
      summary = linkedUnderflow
        ? "Linked List Stack UNDERFLOW! head == NULL means the stack is empty."
        : `Linked Pop() returned ${linkedPopped}, advanced head to ${linkedNodes.length > 1 ? linkedNodes[1].addr : "NULL"}, and freed the old head node.`;
    }

    setLastFrame({
      op: (arrUnderflow && viewMode === "array") || (linkedUnderflow && viewMode === "linked") || (arrUnderflow && linkedUnderflow) ? "UNDERFLOW" : "POP",
      val: arrPopped !== null ? String(arrPopped) : linkedPopped !== null ? String(linkedPopped) : "—",
      arrayTrace,
      linkedTrace,
      message: summary,
    });
  };

  const handlePeek = () => {
    const runArray = viewMode === "compare" || viewMode === "array";
    const runLinked = viewMode === "compare" || viewMode === "linked";

    let arrayTrace = "Not active in Linked-only view";
    let linkedTrace = "Not active in Array-only view";
    let peekVal = "—";

    if (runArray) {
      if (arrTop === -1) {
        setArrAlert("underflow");
        arrayTrace = "PEEK GUARD: top == -1 (empty). Nothing to inspect.";
      } else {
        setArrAlert("peek");
        peekVal = String(arrSlots[arrTop]);
        arrayTrace = `return data[top] -> ${arrSlots[arrTop]} (top stays ${arrTop})`;
      }
    }

    if (runLinked) {
      if (linkedNodes.length === 0) {
        setLinkedAlert("underflow");
        linkedTrace = "PEEK GUARD: head == NULL (empty). Nothing to inspect.";
      } else {
        setLinkedAlert("peek");
        peekVal = String(linkedNodes[0].val);
        linkedTrace = `return head->data -> ${linkedNodes[0].val} (head stays ${linkedNodes[0].addr})`;
      }
    }

    setLastFrame({
      op: "PEEK",
      val: peekVal,
      arrayTrace,
      linkedTrace,
      message:
        peekVal === "—"
          ? "Peek blocked: stack is empty! Always guard Peek against empty state just like Pop."
          : `Peek read top value ${peekVal} in O(1) without modifying top, head, or node count.`,
    });
  };

  const handleReset = () => {
    setArrSlots(INITIAL_ARRAY_SLOTS);
    setArrTop(INITIAL_TOP);
    setArrAlert(null);
    setLinkedNodes(INITIAL_LINKED_NODES);
    setLinkedAlert(null);
    setAddrCounter(4);
    setInputValue("");
    setLastFrame({
      op: "RESET",
      val: "30",
      arrayTrace: "top = 2 -> data[0..2] = [10, 20, 30]",
      linkedTrace: "head -> [30] -> [20] -> [10] -> NULL",
      message: "Reset both stacks to [10, 20, 30] with 30 on top.",
    });
  };

  const handleClearEmpty = () => {
    setArrSlots([null, null, null, null, null]);
    setArrTop(-1);
    setArrAlert(null);
    setLinkedNodes([]);
    setLinkedAlert(null);
    setLastFrame({
      op: "EMPTY",
      val: "—",
      arrayTrace: "top = -1 (all slots empty)",
      linkedTrace: "head = NULL (0 nodes allocated)",
      message: "Emptied both stacks (top = -1, head = NULL). Try clicking Pop or Peek to test Underflow guards!",
    });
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
        {/* SECTION 1: HEADER */}
        <header ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg">
            <span>🥞</span>
            <span>DSA Module 001_003 · Topic 0</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Stack ADT Architecture: Array Implementation (top = -1) vs Dynamic Linked List
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Master the Last-In, First-Out (LIFO) discipline and compare contiguous fixed-capacity arrays against pointer-linked heap frames in C.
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
                🍽️
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher's Desk: The Canteen Plate Dispenser Analogy
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Plain-English LIFO Intuition &amp; Barrackpore Lab Discussion
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-cyan-400 font-bold">1. Only One Active End (LIFO)</div>
                <p className="leading-relaxed">
                  Picture a spring-loaded plate stack in the canteen. You only ever place a plate on <strong>top</strong> (Push), lift the <strong>top</strong> plate (Pop), or glance at the <strong>top</strong> plate (Peek). The last plate placed in is always the first one taken out.
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-sky-400 font-bold">2. Array Stack: Fixed Rack + top Index</div>
                <p className="leading-relaxed">
                  An array stack is a metal rack with <code className="text-sky-300 font-mono">MAX_CAP</code> numbered slots (<code className="font-mono">0 .. MAX_CAP-1</code>). An integer <code className="text-amber-300 font-mono">top = -1</code> tracks the highest occupied slot. Fast and compact, but hit slot <code className="font-mono">MAX_CAP - 1</code> and you trigger <strong>Overflow</strong>!
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-emerald-400 font-bold">3. Linked Stack: head Is Always Top</div>
                <p className="leading-relaxed">
                  A linked list stack allocates each item dynamically with <code className="text-emerald-300 font-mono">malloc()</code> and hooks it onto <code className="text-cyan-300 font-mono">head</code>. Why <code className="font-mono">head</code> and not <code className="font-mono">tail</code>? Because adding and removing at <code className="font-mono">head</code> takes <strong>O(1)</strong> time!
                </p>
              </div>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
              <h3 className="text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base">
                <span>💬</span> Barrackpore Lab Classroom Discussion
              </h3>
              <div className="space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300">
                <p>
                  <strong className="text-emerald-400">Abhronila:</strong> <em>"Sir, why do we start <code className="text-amber-300 font-mono">top</code> at <code className="font-mono">-1</code> instead of <code className="font-mono">0</code>?"</em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong> <em>"Because in C, index <code className="font-mono">0</code> is already a valid slot! If <code className="font-mono">top = 0</code> meant empty, you wouldn't know whether slot <code className="font-mono">0</code> holds real data or nothing. With <code className="font-mono">top = -1</code>, <code className="font-mono">top</code> always equals the exact index of the top element, and <code className="font-mono">top + 1</code> is the exact count!"</em>
                </p>
                <p>
                  <strong className="text-emerald-400">Debangshu:</strong> <em>"And Sir, in the Linked List version, what if I push at the tail like a normal list?"</em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong> <em>"Think about <code className="font-mono">Pop()</code>! Removing the tail of a singly linked list forces you to walk <code className="text-rose-300 font-mono">O(N)</code> nodes just to find the second-to-last node. Making <code className="text-emerald-300 font-mono">head</code> the top keeps both Push and Pop strictly <code className="text-emerald-300 font-mono">O(1)</code>."</em>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE STACK ADT (LIFO) PLAYGROUND */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            {/* Header + Side-by-Side Mode Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🔬</span> Stack ADT (LIFO) Side-by-Side Playground
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Switch views or run both architectures together to watch <code className="text-amber-300 font-mono">top = -1</code>, Overflow/Underflow guards, and live <code className="text-emerald-300 font-mono">head</code> stack frames.
                </p>
              </div>

              {/* Mode Switcher */}
              <div className="inline-flex rounded-xl bg-slate-950 p-1 border border-slate-800 text-xs font-mono">
                <button
                  onClick={() => setViewMode("compare")}
                  className={`px-3 py-1.5 rounded-lg transition ${
                    viewMode === "compare"
                      ? "bg-cyan-500 text-slate-950 font-bold"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Side-by-Side
                </button>
                <button
                  onClick={() => setViewMode("array")}
                  className={`px-3 py-1.5 rounded-lg transition ${
                    viewMode === "array"
                      ? "bg-sky-500 text-slate-950 font-bold"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Array (top=-1)
                </button>
                <button
                  onClick={() => setViewMode("linked")}
                  className={`px-3 py-1.5 rounded-lg transition ${
                    viewMode === "linked"
                      ? "bg-emerald-500 text-slate-950 font-bold"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Linked List (head)
                </button>
              </div>
            </div>

            {/* Controls Bar */}
            <div className="flex flex-wrap items-center gap-2.5">
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handlePush();
                }}
                placeholder="Val (auto)"
                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"
              />
              <button
                onClick={handlePush}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-md shadow-cyan-950/50"
              >
                ⬆ Push O(1)
              </button>
              <button
                onClick={handlePop}
                className="px-4 py-2 rounded-xl bg-rose-500/90 hover:bg-rose-400 text-slate-950 font-bold text-xs sm:text-sm transition"
              >
                ⬇ Pop O(1)
              </button>
              <button
                onClick={handlePeek}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition"
              >
                👁 Peek Top
              </button>
              <button
                onClick={handleClearEmpty}
                className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-300 border border-amber-500/30 text-xs sm:text-sm font-semibold transition"
              >
                Empty Stack
              </button>
              <button
                onClick={handleReset}
                className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs sm:text-sm transition"
              >
                Reset
              </button>
            </div>

            {/* Live Stack Panels */}
            <div
              className={`grid gap-6 ${
                viewMode === "compare" ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"
              }`}
            >
              {/* PANEL A: FIXED ARRAY STACK */}
              {(viewMode === "compare" || viewMode === "array") && (
                <div
                  className={`rounded-2xl border p-5 bg-slate-950/90 space-y-4 transition-colors ${
                    arrAlert === "overflow" || arrAlert === "underflow"
                      ? "border-rose-500/70 shadow-lg shadow-rose-950/40"
                      : arrAlert === "peek"
                      ? "border-amber-400/70"
                      : "border-sky-500/30"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <div>
                      <h3 className="text-base font-bold text-sky-300 font-mono">
                        1. Fixed Array Stack (MAX_CAP = {MAX_CAP})
                      </h3>
                      <p className="text-[11px] text-slate-400">
                        Contiguous slots <code className="font-mono text-slate-300">data[0..{MAX_CAP - 1}]</code>
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span
                        className={`px-2.5 py-1 rounded-lg border ${
                          arrTop === -1
                            ? "bg-rose-950/60 border-rose-500/50 text-rose-300"
                            : arrTop === MAX_CAP - 1
                            ? "bg-amber-950/60 border-amber-500/50 text-amber-300"
                            : "bg-slate-900 border-slate-700 text-sky-300"
                        }`}
                      >
                        top = <strong>{arrTop}</strong>
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-300">
                        count = <strong>{arrTop + 1}</strong>/{MAX_CAP}
                      </span>
                    </div>
                  </div>

                  {/* Guard Badges */}
                  <div className="flex flex-wrap gap-2 text-[11px] font-mono">
                    <span
                      className={`px-2.5 py-1 rounded-md border ${
                        arrTop === -1
                          ? "bg-rose-500/20 border-rose-400 text-rose-300 font-bold"
                          : "bg-slate-900 border-slate-800 text-slate-500"
                      }`}
                    >
                      isEmpty (top == -1): {arrTop === -1 ? "TRUE" : "FALSE"}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-md border ${
                        arrTop === MAX_CAP - 1
                          ? "bg-amber-500/20 border-amber-400 text-amber-300 font-bold"
                          : "bg-slate-900 border-slate-800 text-slate-500"
                      }`}
                    >
                      isFull (top == {MAX_CAP - 1}): {arrTop === MAX_CAP - 1 ? "TRUE" : "FALSE"}
                    </span>
                  </div>

                  {/* Array Stack Slots (Rendered Top-Down: index 4 down to 0) */}
                  <div className="space-y-2 pt-1">
                    {Array.from({ length: MAX_CAP }, (_, rev) => MAX_CAP - 1 - rev).map((idx) => {
                      const isActive = idx <= arrTop;
                      const isTop = idx === arrTop;
                      const val = arrSlots[idx];
                      const isStale = !isActive && val !== null;

                      return (
                        <div
                          key={idx}
                          className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border font-mono transition-all duration-200 ${
                            isTop
                              ? arrAlert === "peek"
                                ? "bg-amber-950/50 border-amber-400 shadow-md shadow-amber-950/50"
                                : "bg-sky-950/60 border-sky-400 shadow-md shadow-sky-950/50"
                              : isActive
                              ? "bg-slate-900 border-slate-700 text-slate-100"
                              : "bg-slate-950/60 border-slate-800/80 border-dashed text-slate-600"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xs px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                              data[{idx}]
                            </span>
                            <span className="text-sm font-bold">
                              {isActive ? (
                                <span className="text-white">{val}</span>
                              ) : isStale ? (
                                <span className="text-slate-500 line-through" title="Stale value left in RAM after top--">
                                  {val} <span className="no-underline text-[10px] font-normal">(stale)</span>
                                </span>
                              ) : (
                                <span className="text-slate-600 text-xs">[ empty ]</span>
                              )}
                            </span>
                          </div>

                          <div>
                            {isTop && (
                              <span
                                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                                  arrAlert === "peek"
                                    ? "bg-amber-500/20 border-amber-400 text-amber-300"
                                    : "bg-sky-500/20 border-sky-400 text-sky-300"
                                }`}
                              >
                                ← TOP {arrAlert === "peek" ? "(PEEK)" : ""}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}

                    {/* Base indicator when top == -1 */}
                    <div
                      className={`flex items-center justify-between px-3.5 py-2 rounded-xl border font-mono text-xs ${
                        arrTop === -1
                          ? "bg-rose-950/40 border-rose-500/60 text-rose-300 font-bold"
                          : "bg-slate-900/40 border-slate-800/60 text-slate-600"
                      }`}
                    >
                      <span>index [-1] (empty sentinel)</span>
                      {arrTop === -1 && <span>← TOP (UNDERFLOW GUARD)</span>}
                    </div>
                  </div>
                </div>
              )}

              {/* PANEL B: LINKED LIST STACK */}
              {(viewMode === "compare" || viewMode === "linked") && (
                <div
                  className={`rounded-2xl border p-5 bg-slate-950/90 space-y-4 transition-colors ${
                    linkedAlert === "underflow"
                      ? "border-rose-500/70 shadow-lg shadow-rose-950/40"
                      : linkedAlert === "peek"
                      ? "border-amber-400/70"
                      : "border-emerald-500/30"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <div>
                      <h3 className="text-base font-bold text-emerald-300 font-mono">
                        2. Linked List Stack (head Pointer)
                      </h3>
                      <p className="text-[11px] text-slate-400">
                        Dynamic heap nodes (<code className="font-mono text-slate-300">malloc</code> / <code className="font-mono text-slate-300">free</code>)
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span
                        className={`px-2.5 py-1 rounded-lg border ${
                          linkedNodes.length === 0
                            ? "bg-rose-950/60 border-rose-500/50 text-rose-300"
                            : "bg-slate-900 border-slate-700 text-emerald-300"
                        }`}
                      >
                        head = <strong>{linkedNodes.length > 0 ? linkedNodes[0].addr : "NULL"}</strong>
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-300">
                        size = <strong>{linkedNodes.length}</strong> (∞)
                      </span>
                    </div>
                  </div>

                  {/* Guard Badges */}
                  <div className="flex flex-wrap gap-2 text-[11px] font-mono">
                    <span
                      className={`px-2.5 py-1 rounded-md border ${
                        linkedNodes.length === 0
                          ? "bg-rose-500/20 border-rose-400 text-rose-300 font-bold"
                          : "bg-slate-900 border-slate-800 text-slate-500"
                      }`}
                    >
                      isEmpty (head == NULL): {linkedNodes.length === 0 ? "TRUE" : "FALSE"}
                    </span>
                    <span className="px-2.5 py-1 rounded-md border bg-emerald-950/40 border-emerald-700/50 text-emerald-300">
                      Fixed Cap: NONE (grows on heap)
                    </span>
                  </div>

                  {/* Linked List Stack Frames */}
                  <div className="space-y-2 pt-1 max-h-[340px] overflow-y-auto pr-1">
                    {linkedNodes.length === 0 ? (
                      <div className="p-6 rounded-xl border border-dashed border-rose-500/50 bg-rose-950/20 text-center font-mono text-xs text-rose-300">
                        head → NULL (0 heap frames allocated; Pop triggers Underflow)
                      </div>
                    ) : (
                      linkedNodes.map((node, idx) => {
                        const isHead = idx === 0;
                        const nextAddr = idx + 1 < linkedNodes.length ? linkedNodes[idx + 1].addr : "NULL";
                        return (
                          <div key={node.id} className="space-y-1">
                            <div
                              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border font-mono transition-all duration-200 ${
                                isHead
                                  ? linkedAlert === "peek"
                                    ? "bg-amber-950/50 border-amber-400 shadow-md shadow-amber-950/50"
                                    : "bg-emerald-950/50 border-emerald-400 shadow-md shadow-emerald-950/50"
                                  : "bg-slate-900 border-slate-700"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-[11px] px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400">
                                  @{node.addr}
                                </span>
                                <span className="text-sm font-bold text-white">data: {node.val}</span>
                              </div>

                              <div className="flex items-center gap-2">
                                <span className="text-[11px] text-sky-300 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                                  next → {nextAddr}
                                </span>
                                {isHead && (
                                  <span
                                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                                      linkedAlert === "peek"
                                        ? "bg-amber-500/20 border-amber-400 text-amber-300"
                                        : "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                                    }`}
                                  >
                                    HEAD {linkedAlert === "peek" ? "(PEEK)" : ""}
                                  </span>
                                )}
                              </div>
                            </div>
                            {idx < linkedNodes.length - 1 && (
                              <div className="text-center text-emerald-500 text-xs font-mono leading-none">↓</div>
                            )}
                          </div>
                        );
                      })
                    )}

                    {linkedNodes.length > 0 && (
                      <div className="text-center pt-1">
                        <span className="inline-block px-3 py-1 rounded-lg bg-slate-900 border border-rose-500/40 text-rose-400 font-mono text-[11px] font-bold">
                          ↓ NULL (Stack Bottom)
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Live Execution Frame & Narration */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5 font-mono text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-bold">
                    FRAME: {lastFrame.op}
                  </span>
                  <span className="text-slate-400">
                    Active Value: <strong className="text-white">{lastFrame.val}</strong>
                  </span>
                </div>
                <span className="text-slate-500">All operations run in O(1)</span>
              </div>

              {(viewMode === "compare" || viewMode === "array") && (
                <div className="text-sky-300">
                  <span className="text-slate-500">Array C Trace: </span>
                  {lastFrame.arrayTrace}
                </div>
              )}
              {(viewMode === "compare" || viewMode === "linked") && (
                <div className="text-emerald-300">
                  <span className="text-slate-500">Linked C Trace: </span>
                  {lastFrame.linkedTrace}
                </div>
              )}

              <div className="pt-1 text-cyan-200 flex items-start gap-2">
                <span>💡</span>
                <span className="leading-relaxed">{lastFrame.message}</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: STEP-BY-STEP MECHANICS, TRAPS & COMPLEXITY */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>📚</span> Step-by-Step Mechanics &amp; Beginner Traps
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-400">1️⃣ Fixed Array Stack (top = -1)</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Start <code className="font-mono text-amber-300">top = -1</code>. On Push, increment <strong>before</strong> writing (<code className="font-mono text-sky-300">++top</code>). On Pop, read <strong>before</strong> decrementing (<code className="font-mono text-rose-300">top--</code>).
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-sky-300 space-y-1">
                <div>if (s-&gt;top == MAX_CAP - 1) return false; // Overflow</div>
                <div>s-&gt;data[++(s-&gt;top)] = value;</div>
                <div>if (s-&gt;top == -1) return false; // Underflow</div>
                <div>*out = s-&gt;data[(s-&gt;top)--];</div>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-emerald-400">2️⃣ Linked List Stack (head = TOP)</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Treat <code className="font-mono text-emerald-300">head</code> as the top so both Push and Pop touch only the first node in <strong>O(1)</strong>. Always save <code className="font-mono">temp = head</code> and call <code className="font-mono text-rose-300">free(temp)</code> on Pop!
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 space-y-1">
                <div>newNode-&gt;next = s-&gt;head; s-&gt;head = newNode; // Push</div>
                <div>Node *temp = s-&gt;head;</div>
                <div>s-&gt;head = temp-&gt;next; free(temp); // Pop</div>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-amber-400">3️⃣ Architectural Trade-Offs</h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                <li><strong>Cache Locality:</strong> Array slots sit side by side in RAM, beating scattered heap nodes in tight loops.</li>
                <li><strong>Memory Waste vs Overhead:</strong> Empty array slots waste unused capacity upfront; linked nodes pay an extra <code className="font-mono text-cyan-300">next</code> pointer (8 bytes on 64-bit) per item.</li>
                <li><strong>Growth Ceiling:</strong> Arrays hit hard Overflow at <code className="font-mono">MAX_CAP</code>; linked lists grow until OS heap runs out.</li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-rose-400">4️⃣ Common Beginner Traps</h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                <li><strong>Post-increment on Push:</strong> Writing <code className="font-mono text-rose-300">data[top++]</code> when <code className="font-mono">top = -1</code> writes into <code className="font-mono">data[-1]</code>!</li>
                <li><strong>Checking <code className="font-mono">top &lt;= 0</code> for empty:</strong> Index <code className="font-mono">0</code> holds a valid bottom element—only <code className="font-mono">top == -1</code> is empty.</li>
                <li><strong>Forgetting <code className="font-mono">free(temp)</code>:</strong> Moving <code className="font-mono">head = head-&gt;next</code> without freeing leaks heap memory on every Pop.</li>
              </ul>
            </div>
          </div>

          {/* Complexity & Comparison Table */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto">
            <h3 className="text-lg font-bold text-cyan-300 mb-4">Complexity &amp; Memory Summary</h3>
            <table className="w-full text-left text-xs sm:text-sm font-mono border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2 pr-4">Operation / Property</th>
                  <th className="py-2 px-4 text-sky-300">Array Stack (top = -1)</th>
                  <th className="py-2 pl-4 text-emerald-300">Linked List Stack (head)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-slate-300">
                <tr>
                  <td className="py-2.5 pr-4 text-slate-200">Push / Pop / Peek</td>
                  <td className="py-2.5 px-4 text-emerald-400">O(1) worst-case</td>
                  <td className="py-2.5 pl-4 text-emerald-400">O(1) worst-case</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-slate-200">isEmpty Guard</td>
                  <td className="py-2.5 px-4">top == -1</td>
                  <td className="py-2.5 pl-4">head == NULL</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-slate-200">Overflow Condition</td>
                  <td className="py-2.5 px-4 text-amber-300">top == MAX_CAP - 1</td>
                  <td className="py-2.5 pl-4">malloc() == NULL (heap full)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-slate-200">Space Overhead</td>
                  <td className="py-2.5 px-4">Fixed MAX_CAP upfront; 0 ptr/item</td>
                  <td className="py-2.5 pl-4">Dynamic; +1 next ptr per node</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 5: CODE DEMO */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <span>🛠️</span> Runnable C Implementation
          </h2>
          <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="stack_adt_demo.c" />
        </section>

        {/* SECTION 6: FAQS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate questions={questions} />
        </section>

        {/* SECTION 7: PRINTABLE NOTE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic Note: Stack ADT Architecture — Array (top = -1) vs Dynamic Linked List"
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
