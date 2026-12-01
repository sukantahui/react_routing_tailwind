import React, { useEffect, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic5_files/topic5_questions";
import noteText from "./topic5_files/topic5_note.txt?raw";
import demoCode from "./topic5_files/ExampleDiscussionFindingTopKLaDemo.c?raw";

const DEFAULT_STREAM = [12, 5, 40, 8, 99, 23, 60];
const DEFAULT_K = 3;

function minHeapifyUp(arr, startIdx) {
  const next = [...arr];
  let idx = startIdx;
  let swaps = 0;
  const trace = [];
  while (idx > 0) {
    const parent = Math.floor((idx - 1) / 2);
    if (next[parent] <= next[idx]) break;
    trace.push(`swap idx ${parent} (${next[parent]}) ↔ idx ${idx} (${next[idx]})`);
    [next[parent], next[idx]] = [next[idx], next[parent]];
    swaps += 1;
    idx = parent;
  }
  return { heap: next, finalIdx: idx, swaps, trace };
}

function minHeapifyDown(arr, startIdx) {
  const next = [...arr];
  let idx = startIdx;
  let swaps = 0;
  const trace = [];
  while (true) {
    let smallest = idx;
    const left = 2 * idx + 1;
    const right = 2 * idx + 2;
    if (left < next.length && next[left] < next[smallest]) {
      smallest = left;
    }
    if (right < next.length && next[right] < next[smallest]) {
      smallest = right;
    }
    if (smallest === idx) break;
    trace.push(`swap idx ${idx} (${next[idx]}) ↔ idx ${smallest} (${next[smallest]})`);
    [next[idx], next[smallest]] = [next[smallest], next[idx]];
    swaps += 1;
    idx = smallest;
  }
  return { heap: next, finalIdx: idx, swaps, trace };
}

export default function Topic5() {
  const sectionRefs = useRef([]);

  // Interactive Stream Top-K Simulator State (K = 3)
  const [kCapacity, setKCapacity] = useState(DEFAULT_K);
  const [streamItems, setStreamItems] = useState(
    DEFAULT_STREAM.map((val, idx) => ({
      uid: idx,
      value: val,
      status: "pending", // pending | in-heap | evicted | rejected
    }))
  );
  const [nextStreamIdx, setNextStreamIdx] = useState(0);
  const [heap, setHeap] = useState([]); // Array of { uid, value }
  const [highlightedIndices, setHighlightedIndices] = useState([]);
  const [lastAction, setLastAction] = useState({
    type: "idle",
    headline: "Stream ready (K = 3). Click 'Feed Next Number' to send 12 into the size-3 Min-Heap.",
    detail: "Notice how heap[0] becomes the Gatekeeper once all 3 VIP seats are occupied.",
  });
  const [historyLog, setHistoryLog] = useState([]);
  const [totalComparisons, setTotalComparisons] = useState(0);
  const [totalSwaps, setTotalSwaps] = useState(0);
  const [customInput, setCustomInput] = useState("");
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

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

  const processIncomingValue = (rawVal, existingUid = null) => {
    const uid = existingUid !== null ? existingUid : streamItems.length;
    const stepNum = historyLog.length + 1;

    if (heap.length < kCapacity) {
      // Phase 1: Warm-up fill
      const rawArr = [...heap.map((node) => node.value), rawVal];
      const rawNodes = [...heap, { uid, value: rawVal }];

      // Perform heapifyUp while tracking node objects cleanly
      const nodes = [...rawNodes];
      let idx = nodes.length - 1;
      let swaps = 0;
      const trace = [];
      while (idx > 0) {
        const parent = Math.floor((idx - 1) / 2);
        if (nodes[parent].value <= nodes[idx].value) break;
        trace.push(`swap[${parent}↔${idx}]`);
        [nodes[parent], nodes[idx]] = [nodes[idx], nodes[parent]];
        swaps += 1;
        idx = parent;
      }

      // Consistency check with numeric helper
      const numericCheck = minHeapifyUp(rawArr, rawArr.length - 1);
      setHeap(nodes);
      setHighlightedIndices([idx]);
      setTotalComparisons((c) => c + Math.max(1, swaps));
      setTotalSwaps((s) => s + numericCheck.swaps);

      setStreamItems((prev) => {
        if (existingUid !== null) {
          return prev.map((it) => (it.uid === existingUid ? { ...it, status: "in-heap" } : it));
        }
        return [...prev, { uid, value: rawVal, status: "in-heap" }];
      });

      const gatekeeper = nodes[0].value;
      const actionMsg =
        swaps > 0
          ? `Inserted ${rawVal} and bubbled up (${trace.join(", ")}).`
          : `Inserted ${rawVal} at index ${idx} (already satisfies Min-Heap invariant).`;

      setLastAction({
        type: "fill",
        headline: `Step ${stepNum}: FILL (${nodes.length}/${kCapacity} seats used) — Seated ${rawVal}`,
        detail: `${actionMsg} Current Gatekeeper heap[0] = ${gatekeeper}.`,
      });

      setHistoryLog((prev) => [
        {
          step: stepNum,
          val: rawVal,
          kind: "FILL",
          msg: `${actionMsg} Heap: [${nodes.map((n) => n.value).join(", ")}]`,
        },
        ...prev,
      ]);
      return;
    }

    // Phase 2: Heap is full (size === K). Compare incoming value against Gatekeeper heap[0].
    const gatekeeperNode = heap[0];
    setTotalComparisons((c) => c + 1);

    if (rawVal > gatekeeperNode.value) {
      const evictedUid = gatekeeperNode.uid;
      const evictedVal = gatekeeperNode.value;

      // Replace root directly and heapifyDown(0)
      const nodes = [...heap];
      nodes[0] = { uid, value: rawVal };
      let idx = 0;
      let swaps = 0;
      const trace = [];
      const touched = [0];

      while (true) {
        let smallest = idx;
        const left = 2 * idx + 1;
        const right = 2 * idx + 2;
        if (left < nodes.length && nodes[left].value < nodes[smallest].value) {
          smallest = left;
        }
        if (right < nodes.length && nodes[right].value < nodes[smallest].value) {
          smallest = right;
        }
        if (smallest === idx) break;
        trace.push(`swap idx ${idx} (${nodes[idx].value}) ↔ idx ${smallest} (${nodes[smallest].value})`);
        [nodes[idx], nodes[smallest]] = [nodes[smallest], nodes[idx]];
        swaps += 1;
        touched.push(smallest);
        idx = smallest;
      }

      const numericCheck = minHeapifyDown([rawVal, ...heap.slice(1).map((n) => n.value)], 0);

      setHeap(nodes);
      setHighlightedIndices(touched);
      setTotalSwaps((s) => s + numericCheck.swaps);

      setStreamItems((prev) => {
        const updated = prev.map((it) => {
          if (it.uid === evictedUid) return { ...it, status: "evicted" };
          if (existingUid !== null && it.uid === existingUid) return { ...it, status: "in-heap" };
          return it;
        });
        if (existingUid === null) {
          return [...updated, { uid, value: rawVal, status: "in-heap" }];
        }
        return updated;
      });

      const siftNote =
        swaps > 0
          ? `Sifted down in O(log K): ${trace.join(", ")}.`
          : `No sift-down swap needed: ${rawVal} is already smaller than or equal to its children.`;

      setLastAction({
        type: "evict",
        headline: `Step ${stepNum}: EVICT ${evictedVal} -> Admit ${rawVal} (since ${rawVal} > ${evictedVal})`,
        detail: `${siftNote} New Gatekeeper heap[0] = ${nodes[0].value}.`,
      });

      setHistoryLog((prev) => [
        {
          step: stepNum,
          val: rawVal,
          kind: "EVICT",
          msg: `${rawVal} beat Gatekeeper ${evictedVal}. ${siftNote} Heap: [${nodes.map((n) => n.value).join(", ")}]`,
        },
        ...prev,
      ]);
    } else {
      // Reject immediately in O(1)
      setHighlightedIndices([0]);
      setStreamItems((prev) => {
        if (existingUid !== null) {
          return prev.map((it) => (it.uid === existingUid ? { ...it, status: "rejected" } : it));
        }
        return [...prev, { uid, value: rawVal, status: "rejected" }];
      });

      setLastAction({
        type: "reject",
        headline: `Step ${stepNum}: REJECT ${rawVal} in O(1) (since ${rawVal} <= Gatekeeper ${gatekeeperNode.value})`,
        detail: `0 swaps performed! All ${kCapacity} seated elements are already at least ${gatekeeperNode.value}, so ${rawVal} cannot enter Top-${kCapacity}.`,
      });

      setHistoryLog((prev) => [
        {
          step: stepNum,
          val: rawVal,
          kind: "REJECT",
          msg: `Rejected ${rawVal} <= Gatekeeper ${gatekeeperNode.value} in O(1) with 0 swaps.`,
        },
        ...prev,
      ]);
    }
  };

  const handleFeedNextFromPreset = () => {
    if (nextStreamIdx >= streamItems.length) return;
    const item = streamItems[nextStreamIdx];
    processIncomingValue(item.value, item.uid);
    setNextStreamIdx((idx) => idx + 1);
  };

  const handleFeedCustom = (explicitVal = null) => {
    const parsed = explicitVal !== null ? explicitVal : parseInt(customInput, 10);
    if (isNaN(parsed)) return;
    setIsAutoPlaying(false);
    processIncomingValue(parsed, null);
    setNextStreamIdx((idx) => idx + 1);
    if (explicitVal === null) setCustomInput("");
  };

  const handleReset = (newK = kCapacity) => {
    setIsAutoPlaying(false);
    setKCapacity(newK);
    setStreamItems(
      DEFAULT_STREAM.map((val, idx) => ({
        uid: idx,
        value: val,
        status: "pending",
      }))
    );
    setNextStreamIdx(0);
    setHeap([]);
    setHighlightedIndices([]);
    setTotalComparisons(0);
    setTotalSwaps(0);
    setHistoryLog([]);
    setCustomInput("");
    setLastAction({
      type: "idle",
      headline: `Stream reset (K = ${newK}). Click 'Feed Next Number' to send ${DEFAULT_STREAM[0]} into the Min-Heap.`,
      detail: `Gatekeeper heap[0] will guard the Top-${newK} VIP threshold once ${newK} items arrive.`,
    });
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    if (nextStreamIdx >= streamItems.length) {
      setIsAutoPlaying(false);
      return;
    }
    const timer = setTimeout(() => {
      handleFeedNextFromPreset();
    }, 1150);
    return () => clearTimeout(timer);
  });

  const sortedTopKDesc = [...heap].map((n) => n.value).sort((a, b) => b - a);
  const maxHypotheticalRoot = heap.length > 0 ? Math.max(...heap.map((n) => n.value)) : null;

  // Coordinates for SVG binary tree (supports K = 2, 3, or 4 cleanly)
  const treeCoords = [
    { x: 180, y: 46 },  // 0 (root)
    { x: 92, y: 128 },  // 1 (left)
    { x: 268, y: 128 }, // 2 (right)
    { x: 46, y: 196 },  // 3 (left-left if K=4)
  ];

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
      `}</style>

      <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* SECTION 1: HEADER & METADATA */}
        <header ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg">
            <span>⚡</span>
            <span>DSA Segment 2 · Topic 5</span>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Example &amp; Discussion: Finding Top-K Largest Elements in a Stream using a Min-Heap of size K
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Discover why tracking the <strong className="text-amber-300">smallest gatekeeper</strong> inside a tiny size-K Min-Heap solves massive real-time Top-K stream problems in <code className="text-cyan-300 font-mono">O(N log K)</code> time and <code className="text-emerald-300 font-mono">O(K)</code> memory.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">Course Code: DSA-C-205</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">Center: Coder &amp; AccoTax (Barrackpore Lab)</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">Mentor: Sukanta Hui</span>
          </div>
        </header>

        {/* SECTION 2: TEACHER'S DESK — PLAIN-ENGLISH ANALOGY & CLASSROOM DIALOGUE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                👨‍🏫
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher&apos;s Desk: The VIP Gatekeeper Intuition
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Plain-English Analogy &amp; Barrackpore Lab Classroom Discussion
                </p>
              </div>
            </div>

            <div className="space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base">
              {/* Plain-English Analogy */}
              <div className="bg-slate-950/80 border border-amber-500/30 rounded-xl p-5 space-y-3">
                <h3 className="text-amber-300 font-bold flex items-center gap-2 text-base">
                  <span>🎟️</span> The 3-Seat VIP Lounge &amp; The Door Gatekeeper
                </h3>
                <p>
                  Imagine you manage a concert VIP lounge that has <strong className="text-white">only K = 3 seats</strong>, and fans keep arriving in a long, endless line (a data stream). You want the lounge to always hold the <strong className="text-emerald-300">3 highest-scoring VIPs</strong> seen so far.
                </p>
                <p>
                  When a new fan walks up to the door, do you need to ask the <em>richest</em> VIP inside the lounge? <strong className="text-rose-300">No!</strong> You only need to know the score of the <strong className="text-amber-300">weakest VIP currently seated inside</strong> (the person barely hanging on to Seat #3). Put that weakest VIP right by the door as your <strong className="text-cyan-300">Gatekeeper (heap[0])</strong>:
                </p>
                <ul className="list-disc list-inside text-xs sm:text-sm text-slate-300 space-y-1 pl-1">
                  <li>If the newcomer&apos;s score is <span className="text-rose-300 font-mono">&le; heap[0]</span>, turn them away at the door instantly in <span className="text-emerald-300 font-mono">O(1)</span> time!</li>
                  <li>If the newcomer&apos;s score is <span className="text-emerald-300 font-mono">&gt; heap[0]</span>, evict that weakest VIP, give the newcomer the seat, and let the new weakest of the 3 step up to the door in <span className="text-cyan-300 font-mono">O(log K)</span> time!</li>
                </ul>
              </div>

              {/* Classroom Dialogue */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3">
                <h3 className="text-sky-400 font-bold flex items-center gap-2 text-base">
                  <span>💬</span> Barrackpore Lab Classroom Discussion
                </h3>
                <div className="space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1">
                  <p>
                    <strong className="text-emerald-400">Swadeep:</strong> <em>&ldquo;Sir, the question asks for the Top-K LARGEST elements. My first instinct was to build a Max-Heap of size K. Why is everyone saying Min-Heap?&rdquo;</em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong> <em>&ldquo;Great question, Swadeep! Suppose your size-3 Max-Heap currently holds 99 at the root, with 40 and 23 as leaves. Now 60 arrives from the stream. Looking at the root 99 tells you nothing about whether 60 beats 23—and you cannot evict 23 in O(1) because the smallest element is hiding down in the leaves! A Min-Heap flips the door open: the K-th largest sits right at heap[0].&rdquo;</em>
                  </p>
                  <p>
                    <strong className="text-amber-300">Tuhina:</strong> <em>&ldquo;Oh! So when 60 beats the gatekeeper 23, should we call popMin() and then push(60)? Or can we do it faster?&rdquo;</em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong> <em>&ldquo;Sharp observation, Tuhina! Calling popMin() plus push(60) does two O(log K) passes. Instead, overwrite heap[0] = 60 directly and run a single heapifyDown(0). One pass, half the swaps!&rdquo;</em>
                  </p>
                  <p>
                    <strong className="text-sky-300">Abhronila:</strong> <em>&ldquo;Sir, what if a duplicate arrives—say our heap holds [40, 99, 60] and another 40 arrives? Should we evict 40 for 40?&rdquo;</em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong> <em>&ldquo;Never! Check strictly val &gt; heap[0]. If val &le; heap[0], rejecting in O(1) keeps the exact same Top-3 {`{40, 60, 99}`} without wasting a single swap. Whereas if 99 arrives again, 99 &gt; 40 will rightly evict 40.&rdquo;</em>
                  </p>
                  <p>
                    <strong className="text-purple-300">Debangshu:</strong> <em>&ldquo;And if a live server emits 50 million latency numbers a day and we only want the Top 5 slowest requests, our Min-Heap stays just 20 bytes of RAM forever!&rdquo;</em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong> <em>&ldquo;Spot on, Debangshu! Sorting 50 million integers would blow through memory; a size-K Min-Heap handles an infinite stream in O(K) space.&rdquo;</em>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE STREAM TOP-K SIMULATOR (K=3) */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>📡</span> Stream Top-K Simulator (Min-Heap of Size K = {kCapacity})
                </h2>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  Feed [12, 5, 40, 8, 99, 23, 60] one by one and watch the Gatekeeper at heap[0] defend the VIP seats
                </p>
              </div>

              {/* Status Badges */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-amber-300">
                  Gatekeeper heap[0]: <strong className="text-white">{heap.length > 0 ? heap[0].value : "—"}</strong>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400">
                  Comparisons: <strong className="text-white">{totalComparisons}</strong>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400">
                  Swaps: <strong className="text-white">{totalSwaps}</strong>
                </div>
              </div>
            </div>

            {/* Stream Tape */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Live Incoming Data Stream:
                </span>
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
                  <span className="text-emerald-300">● In Heap</span>
                  <span className="text-amber-300">● Evicted</span>
                  <span className="text-rose-300">● Rejected O(1)</span>
                  <span className="text-slate-400">● Pending</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 p-4 bg-slate-950/80 rounded-xl border border-slate-800/80">
                {streamItems.map((item, idx) => {
                  const isNext = idx === nextStreamIdx && item.status === "pending";
                  let badgeClasses = "bg-slate-900 border-slate-700 text-slate-400";
                  let tag = "waiting";
                  if (item.status === "in-heap") {
                    badgeClasses = "bg-emerald-950/70 border-emerald-500/70 text-emerald-200 shadow-md shadow-emerald-950/60";
                    tag = "in heap";
                  } else if (item.status === "evicted") {
                    badgeClasses = "bg-amber-950/40 border-amber-600/50 text-amber-300/80 line-through";
                    tag = "evicted";
                  } else if (item.status === "rejected") {
                    badgeClasses = "bg-rose-950/40 border-rose-600/50 text-rose-300/80";
                    tag = "skip O(1)";
                  } else if (isNext) {
                    badgeClasses = "bg-cyan-950/80 border-cyan-400 text-cyan-200 ring-2 ring-cyan-400/30 scale-105";
                    tag = "next up";
                  }
                  return (
                    <div
                      key={item.uid}
                      className={`flex flex-col items-center px-3.5 py-2 rounded-xl border transition-all duration-300 min-w-[64px] ${badgeClasses}`}
                    >
                      <span className="text-[10px] font-mono opacity-80">{tag}</span>
                      <span className="text-base font-bold">{item.value}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Min-Heap Tree + 1D Array + Why Not Max-Heap Comparison */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left: SVG Min-Heap Tree & 1D C Array */}
              <div className="lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex flex-col justify-between space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-cyan-300 uppercase tracking-wider">
                    Size-{kCapacity} Min-Heap Tree &amp; 1D Array
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    size: {heap.length} / {kCapacity}
                  </span>
                </div>

                {/* SVG Binary Tree */}
                <div className="w-full flex justify-center">
                  <svg viewBox="0 0 360 220" className="w-full max-w-md h-48 overflow-visible">
                    {/* Edges */}
                    {heap.map((_, idx) => {
                      if (idx === 0) return null;
                      const pIdx = Math.floor((idx - 1) / 2);
                      const p = treeCoords[pIdx];
                      const c = treeCoords[idx];
                      if (!p || !c) return null;
                      return (
                        <line
                          key={`edge-${idx}`}
                          x1={p.x}
                          y1={p.y}
                          x2={c.x}
                          y2={c.y}
                          stroke="#334155"
                          strokeWidth="2.5"
                        />
                      );
                    })}

                    {/* Nodes */}
                    {Array.from({ length: kCapacity }).map((_, idx) => {
                      const pos = treeCoords[idx];
                      if (!pos) return null;
                      const node = heap[idx];
                      const isRoot = idx === 0;
                      const isHighlighted = highlightedIndices.includes(idx);

                      return (
                        <g key={`node-${idx}`}>
                          <circle
                            cx={pos.x}
                            cy={pos.y}
                            r="24"
                            fill={
                              !node
                                ? "#0f172a"
                                : isRoot
                                ? "#451a03"
                                : isHighlighted
                                ? "#083344"
                                : "#064e3b"
                            }
                            stroke={
                              !node
                                ? "#334155"
                                : isRoot
                                ? "#f59e0b"
                                : isHighlighted
                                ? "#22d3ee"
                                : "#10b981"
                            }
                            strokeDasharray={!node ? "4 4" : undefined}
                            strokeWidth={isHighlighted ? "3.5" : "2.5"}
                          />
                          <text
                            x={pos.x}
                            y={pos.y + 5}
                            textAnchor="middle"
                            className="font-mono font-bold text-sm"
                            fill={!node ? "#64748b" : "#f8fafc"}
                          >
                            {node ? node.value : "empty"}
                          </text>
                          <text
                            x={pos.x}
                            y={pos.y + 39}
                            textAnchor="middle"
                            className="font-mono text-[10px]"
                            fill={isRoot && node ? "#fbbf24" : "#94a3b8"}
                          >
                            {isRoot ? `heap[0] · GATEKEEPER` : `heap[${idx}]`}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* 1D C Array Layout */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-mono text-slate-400">
                    Contiguous C Memory Buffer (heap[0..{kCapacity - 1}]):
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {Array.from({ length: kCapacity }).map((_, idx) => {
                      const node = heap[idx];
                      const isRoot = idx === 0;
                      return (
                        <div
                          key={`arr-${idx}`}
                          className={`rounded-lg border px-3 py-2 text-center font-mono ${
                            node
                              ? isRoot
                                ? "bg-amber-950/40 border-amber-500/60 text-amber-200"
                                : "bg-slate-900 border-emerald-500/40 text-emerald-200"
                              : "bg-slate-950 border-slate-800 border-dashed text-slate-600"
                          }`}
                        >
                          <div className="text-[10px] text-slate-400">idx [{idx}]</div>
                          <div className="text-sm font-bold">{node ? node.value : "—"}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right: Why NOT Max-Heap + Current Top-K Output */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
                <div className="bg-slate-950/80 border border-rose-500/30 rounded-xl p-4 space-y-2.5">
                  <div className="text-xs font-bold text-rose-300 uppercase tracking-wider flex items-center gap-1.5">
                    <span>⚠️</span> Why NOT a Max-Heap of Size {kCapacity}?
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {heap.length === 0 ? (
                      <>
                        Once elements enter, a <strong className="text-rose-200">Max-Heap</strong> puts the <em>overall maximum</em> at index 0. You would have no O(1) way to see or kick out the weakest candidate!
                      </>
                    ) : (
                      <>
                        A Max-Heap on <span className="font-mono text-slate-200">[ {heap.map((n) => n.value).join(", ")} ]</span> would put <strong className="text-rose-300">{maxHypotheticalRoot}</strong> at root[0]. Knowing {maxHypotheticalRoot} tells you nothing about the cutoff bar! Our <strong className="text-amber-300">Min-Heap</strong> puts <strong className="text-amber-300">{heap[0].value}</strong> at root[0] so any newcomer is judged in O(1).
                      </>
                    )}
                  </p>
                </div>

                <div className="bg-slate-950/80 border border-emerald-500/30 rounded-xl p-4 space-y-2">
                  <div className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                    <span>🏆</span> Current Top-{kCapacity} Largest (Descending)
                  </div>
                  {sortedTopKDesc.length === 0 ? (
                    <p className="text-xs font-mono text-slate-500">Heap is currently empty.</p>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {sortedTopKDesc.map((val, idx) => (
                        <span
                          key={`top-${idx}`}
                          className="px-3 py-1 rounded-lg bg-emerald-950/70 border border-emerald-500/50 text-emerald-200 font-mono text-sm font-bold"
                        >
                          #{idx + 1}: {val}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Recent History Log */}
                <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2 flex-1">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Decision Trace Log
                  </div>
                  <div className="max-h-32 overflow-y-auto space-y-1.5 pr-1 font-mono text-[11px]">
                    {historyLog.length === 0 ? (
                      <p className="text-slate-500">No stream items processed yet.</p>
                    ) : (
                      historyLog.map((entry) => (
                        <div key={entry.step} className="text-slate-300 border-b border-slate-900 pb-1">
                          <span
                            className={`font-bold mr-1.5 ${
                              entry.kind === "EVICT"
                                ? "text-amber-300"
                                : entry.kind === "REJECT"
                                ? "text-rose-300"
                                : "text-cyan-300"
                            }`}
                          >
                            [{entry.kind}]
                          </span>
                          <span>{entry.msg}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Controls */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={handleFeedNextFromPreset}
                disabled={nextStreamIdx >= streamItems.length}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5"
              >
                <span>⏭️</span>
                <span>
                  {nextStreamIdx < streamItems.length
                    ? `Feed Next (${streamItems[nextStreamIdx].value})`
                    : "Preset Stream Complete"}
                </span>
              </button>

              <button
                onClick={() => setIsAutoPlaying((p) => !p)}
                disabled={nextStreamIdx >= streamItems.length && !isAutoPlaying}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-100 font-semibold text-sm transition-all border border-slate-700"
              >
                {isAutoPlaying ? "⏸ Pause" : "▶ Auto-Play"}
              </button>

              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleFeedCustom(null);
                  }}
                  placeholder="Custom int"
                  className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"
                />
                <button
                  onClick={() => handleFeedCustom(null)}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-sm transition-all"
                >
                  + Feed Value
                </button>
              </div>

              <button
                onClick={() => handleFeedCustom(3)}
                className="px-3 py-2 rounded-xl bg-rose-950/70 hover:bg-rose-900/70 text-rose-200 border border-rose-700/60 text-xs font-mono transition-all"
              >
                Test 3 (Reject)
              </button>

              <button
                onClick={() => handleFeedCustom(150)}
                className="px-3 py-2 rounded-xl bg-amber-950/70 hover:bg-amber-900/70 text-amber-200 border border-amber-700/60 text-xs font-mono transition-all"
              >
                Test 150 (Evict)
              </button>

              <button
                onClick={() => handleReset(DEFAULT_K)}
                className="px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 text-sm transition-all border border-slate-700 ml-auto"
              >
                Reset (K=3)
              </button>
            </div>

            {/* Live Action Banner */}
            <div
              className={`rounded-xl p-4 font-mono text-xs border space-y-1 ${
                lastAction.type === "evict"
                  ? "bg-amber-950/30 border-amber-500/40 text-amber-200"
                  : lastAction.type === "reject"
                  ? "bg-rose-950/30 border-rose-500/40 text-rose-200"
                  : lastAction.type === "fill"
                  ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-200"
                  : "bg-slate-950 border-slate-800 text-cyan-300"
              }`}
            >
              <div className="font-bold text-sm">{lastAction.headline}</div>
              <div className="opacity-90">{lastAction.detail}</div>
            </div>
          </div>
        </section>

        {/* SECTION 4: CORE MECHANICS, COMPLEXITY & CORNER CASES */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>⚙️</span> Core Mechanics, Complexity &amp; Corner Cases
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1 */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
                <span>1️⃣</span> Phase 1: Filling the First K Seats
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                While <code className="text-cyan-300 font-mono">heap-&gt;size &lt; K</code>, every arriving stream value is appended to the end of the array and bubbled up using <code className="text-cyan-300 font-mono">heapifyUp</code>.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>Time per warm-up element: <span className="text-emerald-300 font-mono">O(log K)</span>.</li>
                <li>After K elements arrive, <code className="text-amber-300 font-mono">heap[0]</code> holds the K-th largest value.</li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-amber-400 flex items-center gap-2">
                <span>2️⃣</span> Phase 2: Replace-Root Optimization
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Once full, when <code className="text-emerald-300 font-mono">val &gt; heap[0]</code>, overwrite <code className="text-amber-300 font-mono">heap[0] = val</code> directly and run one <code className="text-cyan-300 font-mono">heapifyDown(0)</code> pass.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>Avoids doing <code className="font-mono">popMin()</code> + <code className="font-mono">push()</code> (cuts tree traversals in half!).</li>
                <li>Always compare parent against the <em>smaller</em> of its two children.</li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-rose-400 flex items-center gap-2">
                <span>3️⃣</span> Instant O(1) Rejection &amp; Ties
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                When <code className="text-rose-300 font-mono">val &le; heap[0]</code>, ignore the value immediately. All K seated items are already at least <code className="font-mono">heap[0]</code>.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>Cost: single integer comparison in L1 cache (<span className="text-emerald-300 font-mono">O(1)</span>, 0 swaps).</li>
                <li>Ties equal to <code className="font-mono">heap[0]</code> do not trigger unnecessary heapify work.</li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                <span>4️⃣</span> Corner Cases &amp; C Safety Guards
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Production streaming code must handle small streams, negative values, and deterministic C heap cleanup without sentinel hacks.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>Stream shorter than K (<code className="font-mono">N &lt; K</code>): return all <code className="font-mono">heap-&gt;size</code> items.</li>
                <li>Negative inputs: track explicit <code className="font-mono">size</code> instead of <code className="font-mono">-1</code> sentinels.</li>
                <li>Free <code className="font-mono">heap-&gt;data</code> before <code className="font-mono">heap</code> and neutralize pointers to <code className="font-mono">NULL</code>.</li>
              </ul>
            </div>
          </div>

          {/* Complexity Summary Table */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto">
            <h3 className="text-lg font-bold text-sky-300 mb-4 flex items-center gap-2">
              <span>📊</span> Asymptotic Complexity Summary (N Stream Items, Top K)
            </h3>
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-mono">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2.5 pr-4">Strategy</th>
                  <th className="py-2.5 pr-4">Time Complexity</th>
                  <th className="py-2.5 pr-4">Auxiliary Space</th>
                  <th className="py-2.5">Handles Infinite Stream?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                <tr>
                  <td className="py-2.5 pr-4 text-slate-300">Sort Entire Array</td>
                  <td className="py-2.5 pr-4 text-rose-300">O(N log N)</td>
                  <td className="py-2.5 pr-4 text-rose-300">O(N)</td>
                  <td className="py-2.5 text-rose-300">No (needs all N in RAM)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-slate-300">Max-Heap of Size N</td>
                  <td className="py-2.5 pr-4 text-amber-300">O(N + K log N)</td>
                  <td className="py-2.5 pr-4 text-rose-300">O(N)</td>
                  <td className="py-2.5 text-rose-300">No (stores entire stream)</td>
                </tr>
                <tr className="bg-emerald-950/20">
                  <td className="py-2.5 pr-4 text-emerald-300 font-bold">Min-Heap of Size K (Ours)</td>
                  <td className="py-2.5 pr-4 text-emerald-300 font-bold">O(N log K)</td>
                  <td className="py-2.5 pr-4 text-emerald-300 font-bold">O(K)</td>
                  <td className="py-2.5 text-emerald-300 font-bold">Yes! Constant RAM in N</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 5: CODE DEMO */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <span>🛠️</span> Runnable Production C Implementation
          </h2>
          <EditableCCodeBlock
            code={demoCode}
            initialCode={demoCode}
            title="ExampleDiscussionFindingTopKLaDemo.c"
          />
        </section>

        {/* SECTION 6: FAQS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate
            title="Topic 5 Mastery Check: Top-K Stream via Min-Heap"
            subtitle="25 concept & C implementation questions covering the Gatekeeper invariant, replace-root optimization, and corner cases"
            questions={questions}
          />
        </section>

        {/* SECTION 7: PRINTABLE NOTE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic 5 Note - Top-K Largest in a Stream (Min-Heap of Size K)"
          />
        </section>

        {/* SECTION 8: MENTOR CARD */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <Teacher
            topicName="Top-K Largest Elements in a Stream (Min-Heap of Size K)"
            note="Whenever a problem asks for the Top-K LARGEST items from a stream, pause before reaching for a Max-Heap! Ask yourself: who stands at the door to keep small numbers out? The weakest of the K winners—and that is a Min-Heap root."
          />
        </section>
      </div>
    </>
  );
}
