import React, { useEffect, useMemo, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic2_files/topic2_questions";
import noteText from "./topic2_files/topic2_note.txt?raw";
import demoCode from "./topic2_files/OpenAddressingTechniquesLinearDemo.c?raw";

const TABLE_SIZE = 11;
const DOUBLE_PRIME = 7;

const MODES = {
  linear: {
    id: "linear",
    label: "Linear Probing",
    formula: "h(k, i) = (h1(k) + i) mod 11",
    accent: "cyan",
    summary: "Sequential +1 stride. Great L1 cache locality, vulnerable to Primary Clustering."
  },
  quadratic: {
    id: "quadratic",
    label: "Quadratic Probing",
    formula: "h(k, i) = (h1(k) + i²) mod 11",
    accent: "sky",
    summary: "Square +1, +4, +9 leaps break Primary Clustering, but share Secondary Clustering and a 6-slot reach cap for identical h1(k)."
  },
  double: {
    id: "double",
    label: "Double Hashing",
    formula: "h(k, i) = (h1(k) + i · h2(k)) mod 11,  h2(k) = 7 − (k mod 7)",
    accent: "emerald",
    summary: "Key-dependent stride eliminates both Primary and Secondary Clustering."
  }
};

function positiveMod(val, m) {
  const rem = val % m;
  return rem < 0 ? rem + m : rem;
}

function primaryHash(key) {
  return positiveMod(key, TABLE_SIZE);
}

function secondaryHash(key) {
  return DOUBLE_PRIME - positiveMod(key, DOUBLE_PRIME);
}

function probeAt(key, step, mode) {
  const h1 = primaryHash(key);
  if (mode === "linear") {
    return (h1 + step) % TABLE_SIZE;
  }
  if (mode === "quadratic") {
    return (h1 + step * step) % TABLE_SIZE;
  }
  const h2 = secondaryHash(key);
  return (h1 + step * h2) % TABLE_SIZE;
}

function simulateTable(keyList, mode) {
  const slots = Array(TABLE_SIZE).fill(null);
  const history = [];
  let totalProbes = 0;
  let failedCount = 0;

  for (const key of keyList) {
    const h1 = primaryHash(key);
    const h2 = secondaryHash(key);
    const path = [];
    let placedAt = -1;
    let duplicateAt = -1;

    for (let i = 0; i < TABLE_SIZE; i++) {
      const idx = probeAt(key, i, mode);
      const occupant = slots[idx];
      if (occupant === key) {
        path.push({ step: i, index: idx, status: "duplicate", existingKey: occupant });
        duplicateAt = idx;
        break;
      }
      if (occupant === null) {
        path.push({ step: i, index: idx, status: "placed", existingKey: null });
        slots[idx] = key;
        placedAt = idx;
        break;
      }
      path.push({ step: i, index: idx, status: "collision", existingKey: occupant });
    }

    totalProbes += path.length;
    if (placedAt === -1 && duplicateAt === -1) {
      failedCount += 1;
    }

    history.push({
      key,
      h1,
      h2,
      path,
      placedAt,
      duplicateAt,
      failed: placedAt === -1 && duplicateAt === -1,
      probes: path.length
    });
  }

  return { slots, history, totalProbes, failedCount };
}

function runSearchTrace(slots, key, mode) {
  const h1 = primaryHash(key);
  const h2 = secondaryHash(key);
  const path = [];
  let foundAt = -1;

  for (let i = 0; i < TABLE_SIZE; i++) {
    const idx = probeAt(key, i, mode);
    const occupant = slots[idx];
    if (occupant === null) {
      path.push({ step: i, index: idx, status: "empty-stop", existingKey: null });
      break;
    }
    if (occupant === key) {
      path.push({ step: i, index: idx, status: "found", existingKey: occupant });
      foundAt = idx;
      break;
    }
    path.push({ step: i, index: idx, status: "collision", existingKey: occupant });
  }

  return { key, h1, h2, path, foundAt, probes: path.length };
}

function computeClusterStats(slots) {
  // Identify contiguous occupied runs (linear wrap-aware for run length, plus per-slot cluster id)
  const visited = Array(TABLE_SIZE).fill(false);
  const runs = [];
  const slotRunLength = Array(TABLE_SIZE).fill(0);

  const occupiedCount = slots.filter((v) => v !== null).length;
  if (occupiedCount === TABLE_SIZE) {
    for (let i = 0; i < TABLE_SIZE; i++) slotRunLength[i] = TABLE_SIZE;
    return { maxCluster: TABLE_SIZE, clusterCount: 1, slotRunLength, runs: [{ indices: [...Array(TABLE_SIZE).keys()], length: TABLE_SIZE }] };
  }

  for (let i = 0; i < TABLE_SIZE; i++) {
    if (slots[i] === null || visited[i]) continue;
    // Walk backwards to find true start of contiguous run
    let start = i;
    while (slots[(start - 1 + TABLE_SIZE) % TABLE_SIZE] !== null) {
      start = (start - 1 + TABLE_SIZE) % TABLE_SIZE;
    }
    const indices = [];
    let cur = start;
    while (slots[cur] !== null && !visited[cur]) {
      visited[cur] = true;
      indices.push(cur);
      cur = (cur + 1) % TABLE_SIZE;
    }
    for (const idx of indices) {
      slotRunLength[idx] = indices.length;
    }
    runs.push({ indices, length: indices.length });
  }

  const maxCluster = runs.reduce((acc, r) => Math.max(acc, r.length), 0);
  const multiRuns = runs.filter((r) => r.length >= 2).length;
  return { maxCluster, clusterCount: multiRuns, slotRunLength, runs };
}

export default function Topic2() {
  const sectionRefs = useRef([]);

  // Probing Simulator State (M = 11)
  const [mode, setMode] = useState("linear");
  const [insertedKeys, setInsertedKeys] = useState([22, 33, 44, 55, 12, 23, 34]);
  const [inputKey, setInputKey] = useState("");
  const [activeTrace, setActiveTrace] = useState(null);
  const [visibleProbeStep, setVisibleProbeStep] = useState(99);
  const [statusMessage, setStatusMessage] = useState(
    "Cluster Demo loaded across M = 11 slots. Switch between Linear, Quadratic, and Double Hashing to watch probe paths and Primary Clustering change live."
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

  const simulation = useMemo(() => simulateTable(insertedKeys, mode), [insertedKeys, mode]);
  const clusterStats = useMemo(() => computeClusterStats(simulation.slots), [simulation.slots]);

  // Default displayed trace: explicit activeTrace if set, otherwise the most recent key insertion
  const displayedTrace = useMemo(() => {
    if (activeTrace) return activeTrace;
    if (simulation.history.length > 0) {
      const last = simulation.history[simulation.history.length - 1];
      return { type: "insert", ...last };
    }
    return null;
  }, [activeTrace, simulation.history]);

  const effectivePath = useMemo(() => {
    if (!displayedTrace) return [];
    return displayedTrace.path.slice(0, visibleProbeStep + 1);
  }, [displayedTrace, visibleProbeStep]);

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
    setActiveTrace(null);
    setVisibleProbeStep(99);
    const nextSim = simulateTable(insertedKeys, nextMode);
    setStatusMessage(
      `Switched to ${MODES[nextMode].label}: ${insertedKeys.length} keys re-simulated in ${nextSim.totalProbes} total probes (${nextSim.failedCount} failed).`
    );
  };

  const handleInsertKey = () => {
    const parsed = inputKey.trim() !== "" ? parseInt(inputKey, 10) : Math.floor(Math.random() * 88 + 11);
    if (Number.isNaN(parsed)) {
      setStatusMessage("Please enter a valid integer key (positive, zero, or negative).");
      return;
    }
    if (simulation.slots.every((v) => v !== null) && !simulation.slots.includes(parsed)) {
      setStatusMessage("Table is 100% full (alpha = 1.00). In Open Addressing, no new key can fit without rehashing.");
      return;
    }

    // Check duplicate before appending
    if (insertedKeys.includes(parsed)) {
      const searchRes = runSearchTrace(simulation.slots, parsed, mode);
      setActiveTrace({ type: "search", ...searchRes });
      setVisibleProbeStep(searchRes.path.length - 1);
      setStatusMessage(`Key ${parsed} is already in slot [${searchRes.foundAt}]. Highlighted its ${searchRes.probes}-probe lookup path.`);
      setInputKey("");
      return;
    }

    const nextKeys = [...insertedKeys, parsed];
    const nextSim = simulateTable(nextKeys, mode);
    const lastOp = nextSim.history[nextSim.history.length - 1];
    setInsertedKeys(nextKeys);
    setActiveTrace({ type: "insert", ...lastOp });
    setVisibleProbeStep(lastOp.path.length - 1);

    if (lastOp.failed) {
      setStatusMessage(
        `Insertion FAILED for key ${parsed} under ${MODES[mode].label}! After ${lastOp.probes} probes, the reachable subset of slots was full.`
      );
    } else {
      setStatusMessage(
        `Inserted ${parsed} (h1=${lastOp.h1}${mode === "double" ? `, h2=${lastOp.h2}` : ""}) into slot [${lastOp.placedAt}] using ${lastOp.probes} probe${lastOp.probes === 1 ? "" : "s"}.`
      );
    }
    setInputKey("");
  };

  const handleSearchKey = () => {
    const parsed = parseInt(inputKey, 10);
    if (Number.isNaN(parsed)) {
      setStatusMessage("Enter an integer key in the input box to trace its lookup sequence.");
      return;
    }
    const res = runSearchTrace(simulation.slots, parsed, mode);
    setActiveTrace({ type: "search", ...res });
    setVisibleProbeStep(res.path.length - 1);
    if (res.foundAt !== -1) {
      setStatusMessage(`Search HIT: Key ${parsed} found at slot [${res.foundAt}] in ${res.probes} probe${res.probes === 1 ? "" : "s"}.`);
    } else {
      setStatusMessage(`Search MISS: Key ${parsed} not found — stopped at EMPTY slot after ${res.probes} probe${res.probes === 1 ? "" : "s"}.`);
    }
  };

  const handleLoadClusterPreset = () => {
    const preset = [22, 33, 44, 55, 12, 23, 34];
    setInsertedKeys(preset);
    setActiveTrace(null);
    setVisibleProbeStep(99);
    setStatusMessage(
      "Loaded Cluster Preset [22, 33, 44, 55, 12, 23, 34]: first 4 keys share h1=0, next 3 share h1=1. Compare Linear Clustering vs Quadratic vs Double Hashing!"
    );
  };

  const handleLoadQuadraticTrap = () => {
    const trap = [0, 11, 22, 33, 44, 55, 66];
    setMode("quadratic");
    setInsertedKeys(trap);
    setActiveTrace(null);
    setVisibleProbeStep(99);
    setStatusMessage(
      "Quadratic Half-Table Trap loaded! All 7 keys share h1=0. Since i² mod 11 only hits 6 residues {0,1,4,9,5,3}, key 66 FAILS even with 5 empty slots!"
    );
  };

  const handleClearTable = () => {
    setInsertedKeys([]);
    setActiveTrace(null);
    setVisibleProbeStep(0);
    setInputKey("");
    setStatusMessage("Hash table cleared (M = 11 empty slots, alpha = 0.00). Insert keys to build a new trace.");
  };

  const handleSelectHistoryItem = (item) => {
    setActiveTrace({ type: "insert", ...item });
    setVisibleProbeStep(item.path.length - 1);
    setStatusMessage(
      `Inspecting probe path for key ${item.key}: ${item.path.map((p) => `[${p.index}]`).join(" → ")} (${item.probes} probe${item.probes === 1 ? "" : "s"}).`
    );
  };

  const handleStepProbe = () => {
    if (!displayedTrace || displayedTrace.path.length === 0) return;
    setVisibleProbeStep((prev) => {
      if (prev >= displayedTrace.path.length - 1) return 0;
      return prev + 1;
    });
  };

  const occupiedCount = simulation.slots.filter((v) => v !== null).length;
  const loadFactor = (occupiedCount / TABLE_SIZE).toFixed(2);
  const avgProbes = insertedKeys.length > 0 ? (simulation.totalProbes / insertedKeys.length).toFixed(2) : "0.00";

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
            <span>⚡</span>
            <span>DSA Segment 2 · Topic 2</span>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Open Addressing Techniques: Linear Probing (Primary Clustering), Quadratic Probing, and Double Hashing
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Zero linked lists, zero per-node pointers—every key lives directly inside a single contiguous array. Learn how probe sequences resolve collisions, why Linear Probing builds traffic jams, and how Double Hashing spreads keys cleanly.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">Course Code: DSA-C-202</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">Center: Coder &amp; AccoTax (Barrackpore Lab)</span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">Mentor: Sukanta Hui</span>
          </div>
        </header>

        {/* SECTION 2: ANALOGY & TEACHER'S DESK */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                🅿️
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher&apos;s Desk: The 11-Bay Apartment Parking Lot Analogy
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Plain-English Intuition &amp; Barrackpore Lab Classroom Dialogue
                </p>
              </div>
            </div>

            <div className="space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base">
              {/* Plain-English Analogy */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3">
                <h3 className="text-cyan-400 font-bold flex items-center gap-2 text-base">
                  <span>💡</span> Plain-English Analogy: Parking Without Overflow Lanes
                </h3>
                <p>
                  In Separate Chaining, if two guests arrive for parking bay <code className="text-cyan-300 font-mono">#0</code>, you stack extra cars onto a side street (a linked list). In <strong className="text-white">Open Addressing</strong>, there is no side street—just an <strong className="text-cyan-300">11-bay garage</strong> (slots <code className="font-mono text-cyan-300">0..10</code>). Every car must park inside one of those 11 bays by following a deterministic fallback rule:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 text-xs sm:text-sm">
                  <div className="p-3.5 rounded-lg bg-slate-900/90 border border-cyan-800/50 space-y-1">
                    <div className="font-bold text-cyan-300">1. Linear Probing (+1, +2, +3)</div>
                    <p className="text-slate-400">
                      Bay #0 full? Try #1, then #2, then #3. Soon cars pile up bumper-to-bumper—creating a long <span className="text-amber-300 font-semibold">Primary Cluster</span> that slows down everyone arriving near that block.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-lg bg-slate-900/90 border border-sky-800/50 space-y-1">
                    <div className="font-bold text-sky-300">2. Quadratic Probing (+1, +4, +9)</div>
                    <p className="text-slate-400">
                      Instead of creeping next door, leap over the crowd by <code className="font-mono text-sky-200">i²</code> bays! Great for dodging local jams, though cars assigned to the exact same bay still trace identical leaps (<span className="text-sky-300 font-semibold">Secondary Clustering</span>).
                    </p>
                  </div>
                  <div className="p-3.5 rounded-lg bg-slate-900/90 border border-emerald-800/50 space-y-1">
                    <div className="font-bold text-emerald-300">3. Double Hashing (+i · h2(k))</div>
                    <p className="text-slate-400">
                      Each car carries its own personal stride number <code className="font-mono text-emerald-200">h2(k)</code>! Two cars both assigned to bay #0 immediately scatter along completely different paths.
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
                    <strong className="text-emerald-400">Swadeep:</strong>{" "}
                    <em>&quot;Sir, why does Linear Probing feel fast when the table is mostly empty, yet suddenly freeze up once it crosses 70% full?&quot;</em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                    <em>&quot;Great catch, Swadeep! At low load factor, checking [idx], [idx+1], [idx+2] hits the same 64-byte CPU L1 cache line—almost free! But once adjacent occupied slots merge into a long run, Primary Clustering feeds on itself: a 5-slot block is 5 times more likely to get hit than a single slot, so big clusters swallow smaller ones exponentially.&quot;</em>
                  </p>
                  <p>
                    <strong className="text-amber-300">Tuhina:</strong>{" "}
                    <em>&quot;So Quadratic Probing fixes that with +i², right? Wait—when I tried inserting 7 multiples of 11 into an 11-slot table using (h1 + i²) mod 11, the 7th insertion failed even though 5 slots were still empty!&quot;</em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                    <em>&quot;Exactly! Modulo 11, the squares i² only ever produce 6 distinct remainders: 0, 1, 4, 9, 5, and 3. Pure Quadratic Probing only guarantees a slot when the table is under 50% full (alpha &lt; 0.5).&quot;</em>
                  </p>
                  <p>
                    <strong className="text-sky-300">Abhronila:</strong>{" "}
                    <em>&quot;Then Double Hashing solves both problems! We just compute h1(k) + i * h2(k), right?&quot;</em>
                  </p>
                  <p>
                    <strong className="text-emerald-300">Debangshu:</strong>{" "}
                    <em>&quot;Careful, Abhronila! Yesterday I wrote h2(k) = k mod 7, and when k = 14, h2(14) became 0—my C loop spun forever on slot 3! Using h2(k) = 7 - (k mod 7) keeps the stride between 1 and 7, never zero and always coprime to 11.&quot;</em>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE OPEN ADDRESSING PROBING SIMULATOR (M=11) */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            {/* Simulator Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🔬</span> Open Addressing Probing Simulator (M = 11 Slots)
                </h2>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  {MODES[mode].formula}
                </p>
              </div>

              {/* Live Metrics */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400">
                  α = <strong className="text-white">{occupiedCount}/{TABLE_SIZE} ({loadFactor})</strong>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-amber-400">
                  Max Cluster: <strong className="text-white">{clusterStats.maxCluster}</strong>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400">
                  Total Probes: <strong className="text-white">{simulation.totalProbes}</strong>{" "}
                  <span className="text-slate-400">(avg {avgProbes})</span>
                </div>
              </div>
            </div>

            {/* Mode Toggle Pills */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                {Object.values(MODES).map((m) => {
                  const active = mode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handleModeChange(m.id)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                        active
                          ? "bg-cyan-500 text-slate-950 border-cyan-300 shadow-lg shadow-cyan-950/60"
                          : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white"
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-400">{MODES[mode].summary}</p>
            </div>

            {/* 11-Slot Array Visualizer + Primary Clustering Highlight */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-400 uppercase tracking-wider">
                  Contiguous Hash Table Array (M = 11, Prime):
                </span>
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
                  <span className="inline-flex items-center gap-1.5 text-amber-300">
                    <span className="w-2.5 h-2.5 rounded-sm bg-amber-500/40 border border-amber-400 inline-block" />
                    Probe Collision
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-300">
                    <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500/40 border border-emerald-400 inline-block" />
                    Placed / Found
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-rose-300">
                    <span className="w-2.5 h-2.5 rounded-sm bg-rose-500/30 border border-rose-500/80 inline-block" />
                    Cluster Run (≥ 2 adjacent)
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-11 gap-2 p-4 bg-slate-950/90 rounded-xl border border-slate-800">
                {simulation.slots.map((val, idx) => {
                  const pathEntry = effectivePath.find((p) => p.index === idx);
                  const runLen = clusterStats.slotRunLength[idx];
                  const isInCluster = val !== null && runLen >= 2;
                  const isHomeSlot = displayedTrace && displayedTrace.h1 === idx;

                  let cardStyle = "bg-slate-900/90 border-slate-800 text-slate-400";
                  let badge = null;

                  if (pathEntry) {
                    if (pathEntry.status === "placed" || pathEntry.status === "found" || pathEntry.status === "duplicate") {
                      cardStyle = "bg-emerald-950/80 border-emerald-400 text-emerald-200 shadow-lg shadow-emerald-950/80 scale-[1.03]";
                      badge = `i=${pathEntry.step} ✓`;
                    } else if (pathEntry.status === "empty-stop") {
                      cardStyle = "bg-rose-950/60 border-rose-400 text-rose-200";
                      badge = `i=${pathEntry.step} ✕`;
                    } else {
                      cardStyle = "bg-amber-950/70 border-amber-400 text-amber-200 shadow-md shadow-amber-950/60";
                      badge = `i=${pathEntry.step} ↻`;
                    }
                  } else if (isInCluster) {
                    cardStyle = "bg-rose-950/25 border-rose-500/50 text-slate-100";
                  } else if (val !== null) {
                    cardStyle = "bg-slate-800/80 border-cyan-700/50 text-cyan-100";
                  }

                  return (
                    <div
                      key={idx}
                      className={`relative flex flex-col items-center justify-between p-2.5 rounded-xl border transition-all duration-300 min-h-[96px] ${cardStyle}`}
                    >
                      <div className="w-full flex items-center justify-between text-[10px] font-mono">
                        <span className="text-slate-400">[{idx}]</span>
                        {isHomeSlot && (
                          <span className="px-1 rounded bg-sky-500/20 text-sky-300 border border-sky-500/40 text-[9px]">
                            h1
                          </span>
                        )}
                      </div>

                      <div className="text-lg font-extrabold font-mono my-1">
                        {val !== null ? val : <span className="text-slate-600 text-sm">·</span>}
                      </div>

                      <div className="h-4 flex items-center justify-center">
                        {badge ? (
                          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-950/80">
                            {badge}
                          </span>
                        ) : isInCluster ? (
                          <span className="text-[9px] font-mono text-rose-300/90">
                            run:{runLen}
                          </span>
                        ) : val !== null ? (
                          <span className="text-[9px] font-mono text-slate-500">
                            h1={primaryHash(val)}
                          </span>
                        ) : (
                          <span className="text-[9px] font-mono text-slate-600">empty</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Primary Clustering Health Bar */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-300">Primary Clustering Gauge:</span>
                  {clusterStats.maxCluster >= 5 ? (
                    <span className="px-2 py-0.5 rounded bg-rose-950/80 text-rose-300 border border-rose-700/60 font-mono">
                      Severe Jam ({clusterStats.maxCluster} contiguous slots)
                    </span>
                  ) : clusterStats.maxCluster >= 3 ? (
                    <span className="px-2 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-700/60 font-mono">
                      Moderate Run ({clusterStats.maxCluster} contiguous slots)
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-700/60 font-mono">
                      Well-Dispersed (max run {clusterStats.maxCluster})
                    </span>
                  )}
                </div>
                <div className="font-mono text-slate-400">
                  {clusterStats.clusterCount} multi-slot cluster{clusterStats.clusterCount === 1 ? "" : "s"} ·{" "}
                  {simulation.failedCount > 0 ? (
                    <span className="text-rose-400 font-bold">{simulation.failedCount} failed insert(s)</span>
                  ) : (
                    <span className="text-emerald-400">All insertions succeeded</span>
                  )}
                </div>
              </div>
            </div>

            {/* Active Probe Sequence Trace Tape */}
            {displayedTrace && (
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-mono text-sky-300">
                    <strong>{displayedTrace.type === "search" ? "SEARCH TRACE" : "INSERT TRACE"}</strong>{" "}
                    for key <strong className="text-white">{displayedTrace.key}</strong> ·{" "}
                    <span>h1 = {displayedTrace.h1}</span>
                    {mode === "double" && <span>, h2 = {displayedTrace.h2}</span>}
                  </div>
                  <button
                    type="button"
                    onClick={handleStepProbe}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-mono text-cyan-300 transition"
                  >
                    ⏭️ Step Probe ({Math.min(visibleProbeStep + 1, displayedTrace.path.length)}/{displayedTrace.path.length})
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
                  {effectivePath.map((stepObj, sIdx) => {
                    const pillColor =
                      stepObj.status === "placed" || stepObj.status === "found" || stepObj.status === "duplicate"
                        ? "bg-emerald-950/80 border-emerald-500/60 text-emerald-300"
                        : stepObj.status === "empty-stop"
                        ? "bg-rose-950/80 border-rose-500/60 text-rose-300"
                        : "bg-amber-950/70 border-amber-500/50 text-amber-300";

                    const actionText =
                      stepObj.status === "placed"
                        ? "EMPTY → PLACED"
                        : stepObj.status === "found"
                        ? "MATCH → FOUND"
                        : stepObj.status === "duplicate"
                        ? "EXISTS"
                        : stepObj.status === "empty-stop"
                        ? "EMPTY → MISS"
                        : `held by ${stepObj.existingKey}`;

                    return (
                      <React.Fragment key={sIdx}>
                        <span className={`px-2.5 py-1 rounded-lg border ${pillColor}`}>
                          i={stepObj.step}: [{stepObj.index}] ({actionText})
                        </span>
                        {sIdx < effectivePath.length - 1 && <span className="text-slate-500">→</span>}
                      </React.Fragment>
                    );
                  })}
                  {displayedTrace.failed && visibleProbeStep >= displayedTrace.path.length - 1 && (
                    <span className="px-2.5 py-1 rounded-lg border bg-rose-950 border-rose-500 text-rose-200 font-bold">
                      FAILED (cycle exhausted)
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Controls */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <input
                type="number"
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleInsertKey();
                }}
                placeholder="Key (e.g. 66)"
                className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-32"
              />
              <button
                type="button"
                onClick={handleInsertKey}
                className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-md flex items-center gap-1.5"
              >
                <span>➕</span> Insert Key
              </button>
              <button
                type="button"
                onClick={handleSearchKey}
                className="px-4 py-2 rounded-xl bg-sky-900/70 hover:bg-sky-800 text-sky-200 font-semibold text-xs sm:text-sm transition-all border border-sky-700/70 flex items-center gap-1.5"
              >
                <span>🔍</span> Search Key
              </button>
              <button
                type="button"
                onClick={handleLoadClusterPreset}
                className="px-3.5 py-2 rounded-xl bg-amber-950/60 hover:bg-amber-900/70 text-amber-300 font-semibold text-xs sm:text-sm transition-all border border-amber-700/50"
              >
                Cluster Preset
              </button>
              <button
                type="button"
                onClick={handleLoadQuadraticTrap}
                className="px-3.5 py-2 rounded-xl bg-rose-950/60 hover:bg-rose-900/70 text-rose-300 font-semibold text-xs sm:text-sm transition-all border border-rose-700/50"
              >
                Quadratic 50% Trap
              </button>
              <button
                type="button"
                onClick={handleClearTable}
                className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm transition-all border border-slate-800"
              >
                Clear
              </button>
            </div>

            {/* Insertion History Chips (click any key to inspect its probe path) */}
            {simulation.history.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-mono text-slate-400">
                  Insertion Log (click any key chip to inspect its exact probe sequence):
                </div>
                <div className="flex flex-wrap gap-2">
                  {simulation.history.map((item, idx) => (
                    <button
                      key={`${item.key}-${idx}`}
                      type="button"
                      onClick={() => handleSelectHistoryItem(item)}
                      className={`px-2.5 py-1 rounded-lg border text-xs font-mono transition ${
                        item.failed
                          ? "bg-rose-950/70 border-rose-600 text-rose-200"
                          : displayedTrace && displayedTrace.key === item.key && displayedTrace.type === "insert"
                          ? "bg-cyan-950 border-cyan-400 text-cyan-200"
                          : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
                      }`}
                    >
                      {item.key}{" "}
                      <span className="text-slate-500">
                        ({item.failed ? "FAIL" : `${item.probes}p → [${item.placedAt}]`})
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Status Banner */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-center gap-2">
              <span className="text-base">ℹ️</span>
              <span>{statusMessage}</span>
            </div>
          </div>
        </section>

        {/* SECTION 4: DEEP MECHANICS CARDS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>📚</span> Mechanics of the Three Probing Strategies
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: Linear Probing */}
            <div className="bg-slate-900/80 border border-cyan-500/20 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
                <span>1️⃣</span> Linear Probing &amp; Primary Clustering
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Formula: <code className="font-mono text-cyan-300">h(k, i) = (h1(k) + i) mod M</code>. On collision, the table scans sequentially (+1 step at a time).
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
                <li>
                  <strong className="text-slate-200">Primary Clustering:</strong> Any key hashing into an occupied run of length <code className="font-mono">L</code> must traverse to the end and extend the run to <code className="font-mono">L + 1</code>.
                </li>
                <li>
                  <strong className="text-slate-200">CPU Cache Friendliness:</strong> Because probes sit side-by-side in RAM, sequential checks often hit a single 64-byte L1 cache line (~1ns).
                </li>
                <li>
                  <strong className="text-slate-200">Full-Table Reach:</strong> Since <code className="font-mono">gcd(1, M) = 1</code>, Linear Probing always visits all <code className="font-mono">M</code> slots before failing.
                </li>
              </ul>
            </div>

            {/* Card 2: Quadratic Probing */}
            <div className="bg-slate-900/80 border border-sky-500/20 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-400 flex items-center gap-2">
                <span>2️⃣</span> Quadratic Probing &amp; Secondary Clustering
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Formula: <code className="font-mono text-sky-300">h(k, i) = (h1(k) + c1·i + c2·i²) mod M</code> (commonly <code className="font-mono text-sky-300">c1 = 0, c2 = 1</code>).
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
                <li>
                  <strong className="text-slate-200">Breaks Primary Clustering:</strong> Offsets <code className="font-mono">+1, +4, +9, +16</code> leap out of local runs instead of stacking adjacent elements.
                </li>
                <li>
                  <strong className="text-slate-200">Secondary Clustering:</strong> Two keys with identical <code className="font-mono">h1(k)</code> still follow the exact same sequence because <code className="font-mono">i²</code> ignores <code className="font-mono">k</code>.
                </li>
                <li>
                  <strong className="text-slate-200">Half-Table Theorem:</strong> With prime <code className="font-mono">M</code> and pure <code className="font-mono">i²</code>, only <code className="font-mono">(M + 1) / 2</code> slots are guaranteed reachable—keep <code className="font-mono">α &lt; 0.5</code> (or use triangular offsets <code className="font-mono">i(i+1)/2</code> with <code className="font-mono">M = 2^p</code>).
                </li>
              </ul>
            </div>

            {/* Card 3: Double Hashing */}
            <div className="bg-slate-900/80 border border-emerald-500/20 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                <span>3️⃣</span> Double Hashing (Near-Uniform Probing)
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Formula: <code className="font-mono text-emerald-300">h(k, i) = (h1(k) + i · h2(k)) mod M</code>, using <code className="font-mono text-emerald-300">h2(k) = R − (k mod R)</code> with prime <code className="font-mono">R &lt; M</code>.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
                <li>
                  <strong className="text-slate-200">Rule 1 (Never Zero):</strong> <code className="font-mono">h2(k)</code> must never be <code className="font-mono">0</code>, or <code className="font-mono">i · 0</code> freezes at <code className="font-mono">h1(k)</code> forever.
                </li>
                <li>
                  <strong className="text-slate-200">Rule 2 (Coprime Stride):</strong> <code className="font-mono">gcd(h2(k), M) = 1</code> ensures all <code className="font-mono">M</code> slots are visited before cycling.
                </li>
                <li>
                  <strong className="text-slate-200">Eliminates Both Clusterings:</strong> Provides <code className="font-mono">M(M − 1)</code> distinct probe paths instead of <code className="font-mono">M</code>.
                </li>
              </ul>
            </div>

            {/* Card 4: Corner Cases & C Implementation Pitfalls */}
            <div className="bg-slate-900/80 border border-amber-500/20 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-amber-400 flex items-center gap-2">
                <span>4️⃣</span> Critical Corner Cases &amp; C Safety Rules
              </h3>
              <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                <li>
                  <strong className="text-amber-300">Negative Keys in C:</strong> <code className="font-mono">-15 % 11</code> yields <code className="font-mono">-4</code> in C! Always normalize with <code className="font-mono">(rem &lt; 0) ? rem + M : rem</code> to avoid negative array indexing.
                </li>
                <li>
                  <strong className="text-amber-300">32-bit Overflow in i²:</strong> When <code className="font-mono">i &gt; 46340</code>, <code className="font-mono">i * i</code> overflows signed <code className="font-mono">int</code>. Cast to <code className="font-mono">long long</code> before <code className="font-mono">% M</code>.
                </li>
                <li>
                  <strong className="text-amber-300">Naive Deletion Breaks Search:</strong> Never reset a deleted slot directly to <code className="font-mono">SLOT_EMPTY</code>; mark it <code className="font-mono">SLOT_DELETED</code> (tombstone) so downstream probe chains stay intact.
                </li>
                <li>
                  <strong className="text-amber-300">Zero-Leak Heap Discipline:</strong> Allocate with <code className="font-mono">calloc</code>, validate non-NULL, and free <code className="font-mono">slots</code> before freeing the table struct.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 5: COMPLEXITY & EXPECTED PROBES COMPARISON */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>📊</span> Expected Probe Count &amp; Complexity Summary
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/70 shadow-xl">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-950/90 text-cyan-300 border-b border-slate-800 font-mono">
                  <th className="p-3.5">Probing Technique</th>
                  <th className="p-3.5">Successful Search (Avg)</th>
                  <th className="p-3.5">Unsuccessful Search (Avg)</th>
                  <th className="p-3.5">Clustering Risk</th>
                  <th className="p-3.5">Recommended α Ceiling</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-slate-300">
                <tr className="hover:bg-slate-900/90">
                  <td className="p-3.5 font-semibold text-cyan-300">Linear Probing</td>
                  <td className="p-3.5 font-mono">½(1 + 1 / (1 − α))</td>
                  <td className="p-3.5 font-mono">½(1 + 1 / (1 − α)²)</td>
                  <td className="p-3.5 text-rose-300">Primary Clustering</td>
                  <td className="p-3.5 font-mono">α ≤ 0.50 – 0.65</td>
                </tr>
                <tr className="hover:bg-slate-900/90">
                  <td className="p-3.5 font-semibold text-sky-300">Quadratic Probing</td>
                  <td className="p-3.5 font-mono">Better than Linear</td>
                  <td className="p-3.5 font-mono">Better than Linear</td>
                  <td className="p-3.5 text-amber-300">Secondary Clustering</td>
                  <td className="p-3.5 font-mono">α &lt; 0.50 (pure i²)</td>
                </tr>
                <tr className="hover:bg-slate-900/90">
                  <td className="p-3.5 font-semibold text-emerald-300">Double Hashing</td>
                  <td className="p-3.5 font-mono">(1 / α) · ln(1 / (1 − α))</td>
                  <td className="p-3.5 font-mono">1 / (1 − α)</td>
                  <td className="p-3.5 text-emerald-300">None (Near-Uniform)</td>
                  <td className="p-3.5 font-mono">α ≤ 0.70 – 0.80</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 font-mono">
            Space Complexity: O(M) contiguous heap array · Worst-Case Time (all open addressing at α → 1): O(M).
          </p>
        </section>

        {/* SECTION 6: CODE DEMO */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <span>🛠️</span> Runnable Production C Implementation
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Compiles cleanly with <code className="font-mono text-cyan-300">gcc -Wall -Wextra -Werror</code>, runs all three probing techniques over the identical collision-heavy dataset on <code className="font-mono text-cyan-300">M = 11</code>, measures max contiguous cluster length, and frees all heap allocations cleanly.
          </p>
          <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="OpenAddressingTechniquesLinearDemo.c" />
        </section>

        {/* SECTION 7: FAQS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate
            title="Open Addressing Mastery Quiz & Review"
            subtitle="25 concept-check questions on Linear Probing, Primary Clustering, Quadratic Probing, and Double Hashing"
            questions={questions}
          />
        </section>

        {/* SECTION 8: PRINTABLE NOTE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic Note: Open Addressing Techniques (Linear, Quadratic, Double Hashing)"
          />
        </section>

        {/* SECTION 9: MENTOR CARD */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <Teacher
            topicName="Open Addressing: Linear, Quadratic & Double Hashing"
            note="When building hash tables in C, always ask two questions first: What is my load factor ceiling, and what happens to my probe stride if a key collides? Test Linear Probing at α=0.5 vs α=0.9 in the simulator above—seeing Primary Clustering grow right in front of you makes Knuth's formulas unforgettable."
          />
        </section>
      </div>
    </>
  );
}
