import React, { useEffect, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic3_files/topic3_questions";
import noteText from "./topic3_files/topic3_note.txt?raw";
import demoCode from "./topic3_files/deque_demo.c?raw";

const INITIAL_CAPACITY = 8;

const createInitialState = () => {
  const arr = Array(INITIAL_CAPACITY).fill(null);
  arr[0] = 20;
  arr[1] = 35;
  arr[2] = 50;
  return {
    buffer: arr,
    capacity: INITIAL_CAPACITY,
    front: 0,
    rear: 2,
    size: 3,
    lastOpIdx: null,
  };
};

export default function Topic3() {
  const sectionRefs = useRef([]);

  const initial = createInitialState();
  const [buffer, setBuffer] = useState(initial.buffer);
  const [capacity, setCapacity] = useState(initial.capacity);
  const [front, setFront] = useState(initial.front);
  const [rear, setRear] = useState(initial.rear);
  const [size, setSize] = useState(initial.size);
  const [lastOpIdx, setLastOpIdx] = useState(initial.lastOpIdx);
  const [inputValue, setInputValue] = useState("");
  const [formulaDisplay, setFormulaDisplay] = useState(
    "Ready at front = 0, rear = 2, N = 8. Click 'Push Front' to watch front wrap from 0 to 7!"
  );
  const [statusMessage, setStatusMessage] = useState(
    "Circular Deque initialized with [20, 35, 50] at indices 0..2. Try Push Front to see (0 - 1 + 8) % 8 = 7."
  );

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

  const parseOrRandomValue = () => {
    if (inputValue.trim() !== "") {
      const parsed = parseInt(inputValue, 10);
      if (!isNaN(parsed)) return parsed;
    }
    return Math.floor(Math.random() * 89 + 10);
  };

  const isSlotOccupied = (idx) => {
    if (size === 0) return false;
    if (front <= rear) {
      return idx >= front && idx <= rear;
    }
    return idx >= front || idx <= rear;
  };

  const getLogicalElements = () => {
    const out = [];
    for (let i = 0; i < size; i++) {
      const phys = (front + i) % capacity;
      out.push({ logicalIdx: i, physicalIdx: phys, val: buffer[phys] });
    }
    return out;
  };

  const handlePushFront = () => {
    if (size === capacity) {
      setFormulaDisplay(`FULL! size (${size}) == N (${capacity}). Double capacity or pop first.`);
      setStatusMessage(
        `Buffer is full (${size}/${capacity}). Click "Double Capacity (Resize 2x)" to unwrap into a ${capacity * 2}-slot buffer, or pop an element.`
      );
      return;
    }

    const val = parseOrRandomValue();
    const nextBuf = [...buffer];

    if (size === 0) {
      nextBuf[0] = val;
      setBuffer(nextBuf);
      setFront(0);
      setRear(0);
      setSize(1);
      setLastOpIdx(0);
      setFormulaDisplay("Empty deque: front = 0, rear = 0 (first element placed at slot 0)");
      setStatusMessage(`Push Front (${val}) on empty deque: initialized front = 0, rear = 0.`);
    } else {
      const nextFront = (front - 1 + capacity) % capacity;
      nextBuf[nextFront] = val;
      setBuffer(nextBuf);
      setFront(nextFront);
      setSize(size + 1);
      setLastOpIdx(nextFront);
      setFormulaDisplay(
        `front = (front - 1 + N) % N  →  (${front} - 1 + ${capacity}) % ${capacity} = ${nextFront}`
      );
      setStatusMessage(
        front === 0
          ? `Wrap-around Push Front (${val})! Because front was 0, adding N (${capacity}) kept it non-negative and wrapped cleanly to slot ${nextFront}.`
          : `Push Front (${val}): stepped backward to slot ${nextFront} in O(1) without shifting any elements.`
      );
    }
    setInputValue("");
  };

  const handlePushRear = () => {
    if (size === capacity) {
      setFormulaDisplay(`FULL! size (${size}) == N (${capacity}). Double capacity or pop first.`);
      setStatusMessage(
        `Buffer is full (${size}/${capacity}). Click "Double Capacity (Resize 2x)" to unwrap into a ${capacity * 2}-slot buffer, or pop an element.`
      );
      return;
    }

    const val = parseOrRandomValue();
    const nextBuf = [...buffer];

    if (size === 0) {
      nextBuf[0] = val;
      setBuffer(nextBuf);
      setFront(0);
      setRear(0);
      setSize(1);
      setLastOpIdx(0);
      setFormulaDisplay("Empty deque: front = 0, rear = 0 (first element placed at slot 0)");
      setStatusMessage(`Push Rear (${val}) on empty deque: initialized front = 0, rear = 0.`);
    } else {
      const nextRear = (rear + 1) % capacity;
      nextBuf[nextRear] = val;
      setBuffer(nextBuf);
      setRear(nextRear);
      setSize(size + 1);
      setLastOpIdx(nextRear);
      setFormulaDisplay(
        `rear = (rear + 1) % N  →  (${rear} + 1) % ${capacity} = ${nextRear}`
      );
      setStatusMessage(
        rear === capacity - 1
          ? `Wrap-around Push Rear (${val})! Stepping past ${capacity - 1} wrapped rear back to slot 0.`
          : `Push Rear (${val}): advanced rear to slot ${nextRear} in O(1).`
      );
    }
    setInputValue("");
  };

  const handlePopFront = () => {
    if (size === 0) {
      setFormulaDisplay("UNDERFLOW! size == 0, nothing to pop from front.");
      setStatusMessage("Cannot Pop Front: the circular deque is currently empty.");
      setLastOpIdx(null);
      return;
    }

    const removed = buffer[front];
    const nextBuf = [...buffer];
    nextBuf[front] = null;

    if (size === 1) {
      setBuffer(nextBuf);
      setFront(-1);
      setRear(-1);
      setSize(0);
      setLastOpIdx(null);
      setFormulaDisplay("size == 1: removed last item, reset front = -1, rear = -1");
      setStatusMessage(`Pop Front (${removed}): removed the final element and reset front = rear = -1.`);
    } else {
      const nextFront = (front + 1) % capacity;
      setBuffer(nextBuf);
      setFront(nextFront);
      setSize(size - 1);
      setLastOpIdx(front);
      setFormulaDisplay(
        `front = (front + 1) % N  →  (${front} + 1) % ${capacity} = ${nextFront}`
      );
      setStatusMessage(
        front === capacity - 1
          ? `Pop Front (${removed}): wrapped front from slot ${capacity - 1} back to slot 0.`
          : `Pop Front (${removed}): moved front forward from slot ${front} to slot ${nextFront}.`
      );
    }
  };

  const handlePopRear = () => {
    if (size === 0) {
      setFormulaDisplay("UNDERFLOW! size == 0, nothing to pop from rear.");
      setStatusMessage("Cannot Pop Rear: the circular deque is currently empty.");
      setLastOpIdx(null);
      return;
    }

    const removed = buffer[rear];
    const nextBuf = [...buffer];
    nextBuf[rear] = null;

    if (size === 1) {
      setBuffer(nextBuf);
      setFront(-1);
      setRear(-1);
      setSize(0);
      setLastOpIdx(null);
      setFormulaDisplay("size == 1: removed last item, reset front = -1, rear = -1");
      setStatusMessage(`Pop Rear (${removed}): removed the final element and reset front = rear = -1.`);
    } else {
      const nextRear = (rear - 1 + capacity) % capacity;
      setBuffer(nextBuf);
      setRear(nextRear);
      setSize(size - 1);
      setLastOpIdx(rear);
      setFormulaDisplay(
        `rear = (rear - 1 + N) % N  →  (${rear} - 1 + ${capacity}) % ${capacity} = ${nextRear}`
      );
      setStatusMessage(
        rear === 0
          ? `Pop Rear (${removed}): wrapped rear backward from slot 0 to slot ${nextRear}.`
          : `Pop Rear (${removed}): stepped rear backward from slot ${rear} to slot ${nextRear}.`
      );
    }
  };

  const handleDoubleCapacity = () => {
    if (capacity >= 16) {
      setStatusMessage("Simulator cap reached (N = 16) to keep all ring slots readable on screen.");
      return;
    }
    const newCap = capacity * 2;
    const newBuf = Array(newCap).fill(null);
    for (let i = 0; i < size; i++) {
      newBuf[i] = buffer[(front + i) % capacity];
    }
    setBuffer(newBuf);
    setCapacity(newCap);
    setFront(size === 0 ? -1 : 0);
    setRear(size === 0 ? -1 : size - 1);
    setLastOpIdx(null);
    setFormulaDisplay(
      `Resize ${capacity} → ${newCap}: unwrapped new_data[i] = old_data[(front + i) % ${capacity}] for i = 0..${Math.max(size - 1, 0)}`
    );
    setStatusMessage(
      size === 0
        ? `Doubled capacity to ${newCap} slots (buffer empty).`
        : `Resized to N = ${newCap} and unwrapped ${size} elements cleanly into indices 0..${size - 1} (front = 0, rear = ${size - 1}).`
    );
  };

  const handleWrapPreset = () => {
    const arr = Array(INITIAL_CAPACITY).fill(null);
    arr[6] = 11;
    arr[7] = 22;
    arr[0] = 33;
    arr[1] = 44;
    setBuffer(arr);
    setCapacity(INITIAL_CAPACITY);
    setFront(6);
    setRear(1);
    setSize(4);
    setLastOpIdx(null);
    setFormulaDisplay(
      "Wrapped State Loaded: front = 6, rear = 1 (logical order: 11 → 22 → 33 → 44)"
    );
    setStatusMessage(
      "Loaded wrapped deque where rear (1) sits behind front (6) in physical memory! Try Double Capacity or Pop Rear to observe wrap-around."
    );
  };

  const handleReset = () => {
    const fresh = createInitialState();
    setBuffer(fresh.buffer);
    setCapacity(fresh.capacity);
    setFront(fresh.front);
    setRear(fresh.rear);
    setSize(fresh.size);
    setLastOpIdx(null);
    setInputValue("");
    setFormulaDisplay(
      "Reset to front = 0, rear = 2, N = 8. Click 'Push Front' to watch front wrap from 0 to 7!"
    );
    setStatusMessage(
      "Circular Deque reset to [20, 35, 50] at slots 0..2."
    );
  };

  const logicalList = getLogicalElements();

  // Ring geometry
  const svgSize = 360;
  const cx = svgSize / 2;
  const cy = svgSize / 2;
  const ringR = 118;
  const nodeR = capacity === 8 ? 24 : 16;
  const idxOffset = capacity === 8 ? 35 : 26;
  const ptrOffset = capacity === 8 ? 36 : 27;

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
            <span>🔁</span>
            <span>DSA Module 001_003 · Topic 3</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Double-Ended Queue (Deque): Circular Array Implementation &amp; Dynamic Two-Way Buffer Mechanics
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Grow and shrink a contiguous array from <strong>both</strong> ends in O(1) time using wrap-around modulo arithmetic—and learn how to unwrap the ring cleanly when capacity doubles.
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
                🚉
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher&apos;s Desk: The Circular Two-Door Shuttle Analogy
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Plain-English Intuition &amp; Barrackpore Lab Discussion
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-cyan-400 font-bold">1. Two Doors, One Track</div>
                <p className="leading-relaxed">
                  Imagine an 8-coach circular rail loop at Barrackpore depot. Passengers can board or exit at <strong>both</strong> the <code className="text-cyan-300 font-mono">front</code> door and the <code className="text-emerald-300 font-mono">rear</code> door—making a Deque both a Stack and a Queue in one structure.
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-sky-400 font-bold">2. Why Modulo Wraps Around</div>
                <p className="leading-relaxed">
                  If coaches occupy slots <code className="font-mono text-sky-300">0, 1, 2</code> and a VIP boards at the front, we never shove every coach right! We simply step <code className="font-mono text-amber-300">front</code> backward around the ring from slot <code className="font-mono">0</code> to slot <code className="font-mono">7</code>.
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-emerald-400 font-bold">3. Unwrapping When Full</div>
                <p className="leading-relaxed">
                  When all 8 coaches fill up, we lay down a 16-coach track and march passengers in order from <code className="font-mono text-cyan-300">front</code> to <code className="font-mono text-emerald-300">rear</code> into fresh slots <code className="font-mono">0..7</code> before expanding again.
                </p>
              </div>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
              <h3 className="text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base">
                <span>💬</span> Barrackpore Lab Classroom Discussion
              </h3>
              <div className="space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300">
                <p>
                  <strong className="text-emerald-400">Abhronila:</strong> <em>&quot;Sir, my <code className="text-rose-300 font-mono">push_front</code> crashed with a segmentation fault as soon as <code className="font-mono">front</code> reached <code className="font-mono">0</code>. I wrote <code className="text-rose-300 font-mono">front = (front - 1) % N</code>—shouldn&apos;t <code className="font-mono">-1 % 8</code> be <code className="font-mono">7</code>?&quot;</em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong> <em>&quot;Classic C trap! In mathematics, modulo wraps to 7, but in C, the <code className="font-mono">%</code> operator gives a truncated remainder—so <code className="text-rose-300 font-mono">-1 % 8</code> evaluates to <code className="text-rose-300 font-mono">-1</code>! Always add <code className="text-emerald-300 font-mono">+ N</code> first: <code className="text-emerald-300 font-mono">(front - 1 + N) % N</code>.&quot;</em>
                </p>
                <p>
                  <strong className="text-sky-400">Debangshu:</strong> <em>&quot;And what about when <code className="font-mono">size == N</code> and we call <code className="font-mono">realloc</code> to double capacity?&quot;</em>
                </p>
                <p>
                  <strong className="text-amber-300">Swadeep:</strong> <em>&quot;I tried raw <code className="font-mono">realloc</code> yesterday and my data scrambled! Because when <code className="font-mono">rear &lt; front</code>, the wrapped tail sits before <code className="font-mono">front</code>.&quot;</em>
                </p>
                <p>
                  <strong className="text-emerald-400">Tuhina:</strong> <em>&quot;Exactly! So during resize we allocate <code className="font-mono">2 * N</code>, copy <code className="font-mono">old[(front + i) % N]</code> into <code className="font-mono">new[i]</code>, and reset <code className="font-mono">front = 0, rear = size - 1</code>!&quot;</em>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE CIRCULAR ARRAY DEQUE SIMULATOR */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🎡</span> Circular Array Deque Simulator
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Execute <code className="text-cyan-300 font-mono">Push/Pop Front</code> and <code className="text-emerald-300 font-mono">Push/Pop Rear</code> to observe wrap-around modulo index arithmetic and dynamic unwrapping.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
                  N: <strong className="text-white">{capacity}</strong>
                </span>
                <span className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400">
                  front: <strong className="text-white">{front}</strong>
                </span>
                <span className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-emerald-400">
                  rear: <strong className="text-white">{rear}</strong>
                </span>
                <span className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-amber-400">
                  size: <strong className="text-white">{size}/{capacity}</strong>
                </span>
              </div>
            </div>

            {/* Ring + Logical Sequence */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Circular Ring SVG */}
              <div className="lg:col-span-6 flex justify-center bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <svg
                  viewBox={`0 0 ${svgSize} ${svgSize}`}
                  className="w-full max-w-[330px] h-auto select-none"
                  aria-label="Circular array deque ring diagram"
                >
                  {/* Reference Track Circle */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={ringR}
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                  />

                  {/* Center Info */}
                  <text
                    x={cx}
                    y={cy - 14}
                    textAnchor="middle"
                    className="fill-slate-400 text-[11px] font-mono"
                  >
                    Circular Ring
                  </text>
                  <text
                    x={cx}
                    y={cy + 6}
                    textAnchor="middle"
                    className="fill-cyan-300 text-sm font-bold font-mono"
                  >
                    {size === 0 ? "EMPTY" : size === capacity ? "FULL" : `${size} / ${capacity} USED`}
                  </text>
                  <text
                    x={cx}
                    y={cy + 24}
                    textAnchor="middle"
                    className="fill-slate-400 text-[11px] font-mono"
                  >
                    {size > 0 && rear < front ? "wrapped: rear < front" : "contiguous or empty"}
                  </text>

                  {/* Slots 0..capacity-1 */}
                  {buffer.map((val, idx) => {
                    const angle = -Math.PI / 2 + (2 * Math.PI * idx) / capacity;
                    const x = cx + ringR * Math.cos(angle);
                    const y = cy + ringR * Math.sin(angle);
                    const ix = cx + (ringR + idxOffset) * Math.cos(angle);
                    const iy = cy + (ringR + idxOffset) * Math.sin(angle);
                    const px = cx + (ringR - ptrOffset) * Math.cos(angle);
                    const py = cy + (ringR - ptrOffset) * Math.sin(angle);

                    const occupied = isSlotOccupied(idx);
                    const isLast = lastOpIdx === idx;
                    const isFront = size > 0 && front === idx;
                    const isRear = size > 0 && rear === idx;

                    let fill = "#0f172a";
                    let stroke = "#334155";
                    if (occupied) {
                      fill = "#083344";
                      stroke = "#22d3ee";
                    }
                    if (isLast) {
                      fill = "#451a03";
                      stroke = "#f59e0b";
                    }

                    return (
                      <g key={idx}>
                        <circle
                          cx={x}
                          cy={y}
                          r={nodeR}
                          fill={fill}
                          stroke={stroke}
                          strokeWidth={isLast ? "2.5" : "1.8"}
                        />
                        <text
                          x={x}
                          y={y + 4}
                          textAnchor="middle"
                          className={`font-mono font-bold ${
                            capacity === 8 ? "text-xs" : "text-[10px]"
                          } ${occupied ? "fill-white" : "fill-slate-600"}`}
                        >
                          {val !== null ? val : "—"}
                        </text>
                        <text
                          x={ix}
                          y={iy + 4}
                          textAnchor="middle"
                          className="fill-slate-400 text-[10px] font-mono"
                        >
                          [{idx}]
                        </text>
                        {(isFront || isRear) && (
                          <g>
                            <rect
                              x={px - (isFront && isRear ? 15 : 10)}
                              y={py - 9}
                              width={isFront && isRear ? 30 : 20}
                              height={18}
                              rx={5}
                              fill={isFront && isRear ? "#7c3aed" : isFront ? "#0891b2" : "#059669"}
                            />
                            <text
                              x={px}
                              y={py + 4}
                              textAnchor="middle"
                              className="fill-white text-[10px] font-bold font-mono"
                            >
                              {isFront && isRear ? "F,R" : isFront ? "F" : "R"}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Right Column: Modulo Calculator + Logical Order + Physical Array */}
              <div className="lg:col-span-6 space-y-4">
                {/* Live Modulo Formula */}
                <div className="bg-slate-950 border border-amber-500/30 rounded-xl p-4 space-y-1.5">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
                    Live Modulo Index Calculation
                  </div>
                  <div className="font-mono text-xs sm:text-sm text-amber-200 break-words">
                    {formulaDisplay}
                  </div>
                </div>

                {/* Logical View */}
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-cyan-400 font-bold">Logical Order (Front → Rear)</span>
                    <span className="text-slate-500">via (front + i) % {capacity}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 min-h-[38px]">
                    {logicalList.length === 0 ? (
                      <span className="text-xs font-mono text-slate-500 italic">
                        &lt;empty deque&gt;
                      </span>
                    ) : (
                      logicalList.map((item, k) => (
                        <React.Fragment key={`${item.physicalIdx}-${k}`}>
                          <div className="px-2.5 py-1 rounded-lg bg-cyan-950/70 border border-cyan-600/50 text-xs font-mono text-white flex items-center gap-1.5">
                            <span>{item.val}</span>
                            <span className="text-[10px] text-cyan-300">@{item.physicalIdx}</span>
                          </div>
                          {k + 1 < logicalList.length && (
                            <span className="text-slate-500 font-mono text-xs">→</span>
                          )}
                        </React.Fragment>
                      ))
                    )}
                  </div>
                </div>

                {/* Physical Backing Array */}
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                  <div className="text-xs font-mono text-sky-400 font-bold">
                    Physical Backing Array in C: <code className="text-slate-300">data[0..{capacity - 1}]</code>
                  </div>
                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                    {buffer.map((val, idx) => {
                      const occ = isSlotOccupied(idx);
                      const isF = size > 0 && front === idx;
                      const isR = size > 0 && rear === idx;
                      const isLast = lastOpIdx === idx;
                      return (
                        <div
                          key={idx}
                          className={`rounded-lg p-1.5 text-center font-mono border transition ${
                            isLast
                              ? "bg-amber-950/70 border-amber-500 text-amber-100"
                              : occ
                              ? "bg-slate-900 border-cyan-700/60 text-white"
                              : "bg-slate-950 border-slate-800/80 text-slate-600"
                          }`}
                        >
                          <div className="text-[10px] text-slate-500">[{idx}]</div>
                          <div className="text-xs font-bold">{val !== null ? val : "—"}</div>
                          <div className="text-[9px] h-3">
                            {isF && isR ? (
                              <span className="text-purple-400 font-bold">F,R</span>
                            ) : isF ? (
                              <span className="text-cyan-400 font-bold">F</span>
                            ) : isR ? (
                              <span className="text-emerald-400 font-bold">R</span>
                            ) : (
                              ""
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Controls */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Value (opt)"
                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-200 focus:outline-none focus:border-cyan-500 font-mono w-32"
              />
              <button
                onClick={handlePushFront}
                className="px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition"
              >
                ← Push Front
              </button>
              <button
                onClick={handlePushRear}
                className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition"
              >
                Push Rear →
              </button>
              <button
                onClick={handlePopFront}
                className="px-3.5 py-2 rounded-xl bg-sky-950 hover:bg-sky-900 text-sky-200 border border-sky-700 font-semibold text-xs sm:text-sm transition"
              >
                Pop Front
              </button>
              <button
                onClick={handlePopRear}
                className="px-3.5 py-2 rounded-xl bg-rose-950 hover:bg-rose-900 text-rose-200 border border-rose-700 font-semibold text-xs sm:text-sm transition"
              >
                Pop Rear
              </button>
              <button
                onClick={handleDoubleCapacity}
                disabled={capacity >= 16}
                className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition"
              >
                Double Capacity (2x)
              </button>
              <button
                onClick={handleWrapPreset}
                className="px-3.5 py-2 rounded-xl bg-purple-950/80 hover:bg-purple-900 text-purple-200 border border-purple-700 font-semibold text-xs sm:text-sm transition"
              >
                Preset: Wrapped Ring
              </button>
              <button
                onClick={handleReset}
                className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm border border-slate-800 transition"
              >
                Reset (N=8)
              </button>
            </div>

            {/* Narration Bar */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-start gap-2.5">
              <span>💡</span>
              <span className="leading-relaxed">{statusMessage}</span>
            </div>
          </div>
        </section>

        {/* SECTION 4: STEP-BY-STEP MECHANICS & BEGINNER PITFALLS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>📚</span> Step-by-Step Mechanics &amp; Common Mistakes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400">1️⃣ Backward Wrap: Push Front &amp; Pop Rear</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Stepping backward in C requires adding <code className="font-mono text-emerald-300">N</code> before applying <code className="font-mono">% N</code> so index <code className="font-mono">0</code> wraps cleanly to <code className="font-mono">N - 1</code> instead of <code className="font-mono text-rose-300">-1</code>.
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300">
                front = (front - 1 + N) % N; // push_front<br />
                rear  = (rear  - 1 + N) % N; // pop_rear
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-400">2️⃣ Forward Wrap: Push Rear &amp; Pop Front</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Moving clockwise simply adds <code className="font-mono">1</code> modulo <code className="font-mono">N</code>. When index <code className="font-mono">N - 1</code> increments, <code className="font-mono">N % N</code> lands back on <code className="font-mono">0</code>.
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-sky-300">
                rear  = (rear  + 1) % N; // push_rear<br />
                front = (front + 1) % N; // pop_front
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-amber-400">3️⃣ Dynamic Resize = Unwrap, Not Raw realloc()</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                When <code className="font-mono">size == capacity</code>, allocate <code className="font-mono">2 * capacity</code>, copy elements in logical order, free the old buffer, and reset <code className="font-mono">front = 0</code>, <code className="font-mono">rear = size - 1</code>.
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-amber-300">
                for (int i = 0; i &lt; size; i++)<br />
                &nbsp;&nbsp;new_data[i] = old_data[(front + i) % cap];
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-rose-400">4️⃣ Beginner Traps to Avoid</h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                <li><strong>C negative modulo:</strong> Writing <code className="font-mono text-rose-300">(front - 1) % N</code> yields <code className="font-mono">-1</code> when <code className="font-mono">front == 0</code>.</li>
                <li><strong>Empty first insert:</strong> Always set <code className="font-mono">front = 0; rear = 0;</code> when <code className="font-mono">size == 0</code> instead of applying modulo on <code className="font-mono">-1</code>.</li>
                <li><strong>Last-item pop:</strong> When <code className="font-mono">size == 1</code>, reset both <code className="font-mono">front = -1</code> and <code className="font-mono">rear = -1</code>.</li>
              </ul>
            </div>
          </div>

          {/* Complexity Summary Table */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto">
            <h3 className="text-lg font-bold text-emerald-400 mb-3">⏱️ Time &amp; Space Complexity Summary</h3>
            <table className="w-full text-left text-xs sm:text-sm font-mono border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2 pr-4">Operation</th>
                  <th className="py-2 pr-4">Fixed Circular Array</th>
                  <th className="py-2 pr-4">Dynamic Circular Array</th>
                  <th className="py-2">Notes</th>
                </tr>
              </thead>
              <tbody className="text-slate-200 divide-y divide-slate-800/70">
                <tr>
                  <td className="py-2 pr-4 text-cyan-300">push_front / push_rear</td>
                  <td className="py-2 pr-4 text-emerald-300">O(1)</td>
                  <td className="py-2 pr-4 text-emerald-300">O(1) amortized</td>
                  <td className="py-2 text-slate-400 font-sans">O(N) only on 2x resize &amp; unwrap</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 text-cyan-300">pop_front / pop_rear</td>
                  <td className="py-2 pr-4 text-emerald-300">O(1)</td>
                  <td className="py-2 pr-4 text-emerald-300">O(1)</td>
                  <td className="py-2 text-slate-400 font-sans">Single pointer increment/decrement mod N</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 text-cyan-300">peek_front / peek_rear</td>
                  <td className="py-2 pr-4 text-emerald-300">O(1)</td>
                  <td className="py-2 pr-4 text-emerald-300">O(1)</td>
                  <td className="py-2 text-slate-400 font-sans">Direct array lookup at front or rear</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 text-cyan-300">Random access [i]</td>
                  <td className="py-2 pr-4 text-emerald-300">O(1)</td>
                  <td className="py-2 pr-4 text-emerald-300">O(1)</td>
                  <td className="py-2 text-slate-400 font-sans">Via data[(front + i) % capacity]</td>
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
          <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="deque_demo.c" />
        </section>

        {/* SECTION 6: FAQS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate questions={questions} />
        </section>

        {/* SECTION 7: PRINTABLE NOTE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic Note: Double-Ended Queue (Deque) — Circular Array & Dynamic Two-Way Buffer"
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
