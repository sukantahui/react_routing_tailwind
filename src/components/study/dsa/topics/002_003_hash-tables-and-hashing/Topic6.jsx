import React, { useEffect, useMemo, useRef, useState } from "react";
import CProjectAnswerTemplateEnhanced from "../../../CProjectAnswerTemplateEnhanced";
import projectsData from "./topic6_files/dsa-hashing-projects.json";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic6_files/topic6_questions";
import noteText from "./topic6_files/topic6_note.txt?raw";
import demoCode from "./topic6_files/ClassroomLabDialogueSukantaSirDemo.c?raw";

const UNIFORM_SEED_KEYS = [14, 29, 41, 56, 72, 85, 103];

function computeHashBucket(key, capacity, mode, saltSeed) {
  if (mode === "seeded") {
    // 32-bit avalanche mixer inspired by SplitMix / Murmur finalizer
    let x = ((key ^ saltSeed) >>> 0);
    x = Math.imul(x ^ (x >>> 16), 0x85ebca6b) >>> 0;
    x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35) >>> 0;
    x = (x ^ (x >>> 16)) >>> 0;
    return x % capacity;
  }
  const rem = key % capacity;
  return rem < 0 ? rem + capacity : rem;
}

export default function Topic6() {
  const [enhancedData, setEnhancedData] = useState(null);
  const [showClassroomLab, setShowClassroomLab] = useState(true);
  const sectionRefs = useRef([]);

  // Hash Table Degradation Simulator State
  const [capacity, setCapacity] = useState(11);
  const [hashMode, setHashMode] = useState("uniform"); // "uniform" | "adversarial" | "seeded"
  const [saltSeed, setSaltSeed] = useState(0x9e3779b9);
  const [storedKeys, setStoredKeys] = useState(UNIFORM_SEED_KEYS);
  const [customKeyInput, setCustomKeyInput] = useState("");
  const [probeKeyInput, setProbeKeyInput] = useState("41");
  const [probeTrace, setProbeTrace] = useState(null);
  const [labStatus, setLabStatus] = useState(
    "Uniform spread active across 11 buckets. Average chain length stays near O(1)."
  );

  useEffect(() => {
    // 1. Import all .c files from topic6_files/answers/ as raw text
    const modules = import.meta.glob("./topic6_files/answers/*.c", {
      query: "?raw",
      import: "default",
      eager: true,
    });

    // 2. Build lookup map: filename -> source code string
    const fileMap = {};
    Object.keys(modules).forEach((path) => {
      const fileName = path.split("/").pop();
      fileMap[fileName] = modules[path];
    });

    // 3. Merge source code into each project object's "answer" property
    const enhancedProjects = projectsData.projects.map((proj) => {
      const filePath = proj.answerFile || "";
      const fileName = filePath.split("/").pop();
      const code = fileMap[fileName];

      if (!code) {
        console.warn(`Missing C answer file: ${fileName}`);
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

  useEffect(() => {
    if (!enhancedData) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.06 }
    );

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [enhancedData, showClassroomLab]);

  const addRef = (el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  // Compute bucket chains and degradation metrics
  const simMetrics = useMemo(() => {
    const buckets = Array.from({ length: capacity }, () => []);
    storedKeys.forEach((k) => {
      const idx = computeHashBucket(k, capacity, hashMode, saltSeed);
      buckets[idx].push(k);
    });

    const lengths = buckets.map((b) => b.length);
    const maxChain = lengths.length ? Math.max(...lengths) : 0;
    const nonEmptyCount = lengths.filter((len) => len > 0).length;
    const loadFactor = capacity > 0 ? storedKeys.length / capacity : 0;
    const avgActiveChain = nonEmptyCount > 0 ? storedKeys.length / nonEmptyCount : 0;
    const isDegraded = maxChain >= 4 || loadFactor > 1.25;

    return {
      buckets,
      maxChain,
      nonEmptyCount,
      loadFactor,
      avgActiveChain,
      isDegraded,
    };
  }, [storedKeys, capacity, hashMode, saltSeed]);

  const handleModeSwitch = (nextMode) => {
    setHashMode(nextMode);
    setProbeTrace(null);
    if (nextMode === "uniform") {
      setCapacity(11);
      setStoredKeys(UNIFORM_SEED_KEYS);
      setProbeKeyInput("41");
      setLabStatus(
        "Switched to Uniform Modulo (k % 11): keys distribute evenly across buckets for O(1) lookup."
      );
    } else if (nextMode === "adversarial") {
      const cap = 11;
      setCapacity(cap);
      const crafted = Array.from({ length: 8 }, (_, i) => 3 + i * cap);
      setStoredKeys(crafted);
      setProbeKeyInput(String(crafted[crafted.length - 1]));
      setLabStatus(
        "Adversarial HashDoS Attack (k = 3 + 11*i): all 8 keys collapsed into Bucket 3 -> O(N) chain!"
      );
    } else {
      const nextSeed = (saltSeed + 0x517cc1b7) >>> 0;
      setSaltSeed(nextSeed);
      const crafted = Array.from({ length: 8 }, (_, i) => 3 + i * capacity);
      setStoredKeys(crafted);
      setProbeKeyInput(String(crafted[crafted.length - 1]));
      setLabStatus(
        `Seeded Avalanche Defense (seed 0x${nextSeed.toString(16)}): same adversarial keys scattered across buckets!`
      );
    }
  };

  const handleInsertCustom = () => {
    const parsed = parseInt(customKeyInput, 10);
    if (Number.isNaN(parsed)) {
      setLabStatus("Enter an integer key first (negative integers are also supported safely).");
      return;
    }
    if (storedKeys.includes(parsed)) {
      const idx = computeHashBucket(parsed, capacity, hashMode, saltSeed);
      setLabStatus(`Key ${parsed} already exists in Bucket [${idx}] (duplicate check skipped re-insert).`);
      return;
    }
    const idx = computeHashBucket(parsed, capacity, hashMode, saltSeed);
    setStoredKeys((prev) => [...prev, parsed]);
    setCustomKeyInput("");
    setProbeTrace(null);
    setLabStatus(`Inserted key ${parsed} into Bucket [${idx}].`);
  };

  const handleInjectAdversarialBurst = () => {
    setHashMode((prev) => (prev === "uniform" ? "adversarial" : prev));
    setStoredKeys((prev) => {
      const next = [...prev];
      let added = 0;
      let step = 0;
      while (added < 5 && step < 200) {
        const candidate = 3 + step * capacity;
        if (!next.includes(candidate)) {
          next.push(candidate);
          added++;
        }
        step++;
      }
      return next;
    });
    setProbeTrace(null);
    setLabStatus(
      `Injected 5 keys congruent to 3 (mod ${capacity}). Watch Bucket [3] under unseeded modulo vs seeded defense!`
    );
  };

  const handleInsertUniformKey = () => {
    let candidate = Math.floor(Math.random() * 250) + 1;
    let guard = 0;
    while (storedKeys.includes(candidate) && guard < 50) {
      candidate += 7;
      guard++;
    }
    const idx = computeHashBucket(candidate, capacity, hashMode, saltSeed);
    setStoredKeys((prev) => [...prev, candidate]);
    setProbeTrace(null);
    setLabStatus(`Inserted random key ${candidate} into Bucket [${idx}].`);
  };

  const handleProbeSearch = () => {
    const target = parseInt(probeKeyInput, 10);
    if (Number.isNaN(target)) {
      setLabStatus("Enter a valid integer key to trace its bucket lookup.");
      return;
    }
    const idx = computeHashBucket(target, capacity, hashMode, saltSeed);
    const chain = simMetrics.buckets[idx];
    const foundAt = chain.indexOf(target);
    const steps = foundAt >= 0 ? foundAt + 1 : chain.length;
    setProbeTrace({
      key: target,
      bucket: idx,
      found: foundAt >= 0,
      steps,
      chainLength: chain.length,
    });
    setLabStatus(
      foundAt >= 0
        ? `Search(${target}) -> Bucket [${idx}], found after ${steps} comparison(s) in chain of length ${chain.length}.`
        : `Search(${target}) -> Bucket [${idx}], miss after scanning all ${chain.length} node(s).`
    );
  };

  const handleRotateSeed = () => {
    const nextSeed = (Math.imul(saltSeed ^ 0x45d9f3b, 0x27d4eb2d) >>> 0) || 0x9e3779b9;
    setHashMode("seeded");
    setSaltSeed(nextSeed);
    setProbeTrace(null);
    setLabStatus(
      `Rotated secret runtime seed to 0x${nextSeed.toString(16)} and re-scattered all ${storedKeys.length} keys.`
    );
  };

  const handleChangeCapacity = (newCap) => {
    setCapacity(newCap);
    setProbeTrace(null);
    setLabStatus(
      `Rehashed table capacity to M = ${newCap} buckets (load factor alpha = ${(
        storedKeys.length / newCap
      ).toFixed(2)}).`
    );
  };

  if (!enhancedData) {
    return (
      <div className="p-6 text-slate-400 flex items-center justify-center min-h-[300px] bg-slate-950">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"></div>
          <span>Loading Hashing &amp; Hash Tables Practical Lab Projects...</span>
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

      <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* TOP COLLAPSIBLE CLASSROOM LAB DIALOGUE & INTERACTIVE DEGRADATION LAB */}
        <section ref={addRef} className="reveal-section max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-5 sm:p-7 shadow-2xl">
            {/* Header Row with Collapse Toggle */}
            <div className="flex flex-wrap items-start sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl shrink-0">
                  ⚖️
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-700/60 text-cyan-300 text-[11px] font-mono uppercase tracking-wider mb-1">
                    <span>DSA Segment 2 · Module 3 · Topic 6</span>
                  </div>
                  <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-emerald-300 leading-snug">
                    Classroom Lab Dialogue: Sukanta Sir on Worst-Case O(n) Hash Table Degradation vs Average O(1) Operations
                  </h1>
                  <p className="text-xs text-slate-400 mt-1">
                    Coder &amp; AccoTax Barrackpore Lab · Mentor: Sukanta Hui · Students: Swadeep, Tuhina, Abhronila &amp; Debangshu
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowClassroomLab((v) => !v)}
                className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-cyan-300 hover:border-cyan-400 transition cursor-pointer shrink-0"
              >
                {showClassroomLab ? "Hide Classroom Dialogue ▲" : "Show Classroom Dialogue ▼"}
              </button>
            </div>

            {showClassroomLab && (
              <div className="mt-6 pt-6 border-t border-slate-800 space-y-8">
                {/* 1. PLAIN-ENGLISH ANALOGY + TEACHER'S DESK DIALOGUE */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Analogy Card */}
                  <div className="lg:col-span-5 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3">
                    <h2 className="text-base font-bold text-amber-300 flex items-center gap-2">
                      <span>📬</span>
                      <span>Plain-English Analogy: The Post-Office Pigeonhole Room</span>
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Picture a sorting room with <code className="font-mono text-cyan-300">M = 11</code> numbered parcel pigeonholes (<code className="font-mono">0..10</code>). On a normal morning, letters arrive scattered across all 11 boxes, so each box holds only 1 or 2 parcels. Grabbing any parcel takes a single glance: <strong className="text-emerald-300">average O(1)</strong>.
                    </p>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Now imagine a mischievous sender addresses all <code className="font-mono text-rose-300">N = 500</code> parcels to <strong>Box #3</strong> (<code className="font-mono">k = 3 + 11·i</code>). Ten pigeonholes sit completely empty while Box #3 overflows into a 500-parcel stack! Checking every letter in that stack degrades lookup to <strong className="text-rose-300">worst-case O(N)</strong>, and stacking N unique parcels one by one costs <strong className="text-rose-300">Θ(N²)</strong>!
                    </p>
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono text-[11px] text-slate-300 space-y-1">
                      <div className="text-emerald-400">// Normal Day: alpha = N / M = 11 / 11 = 1.0 → ~1 step</div>
                      <div className="text-rose-400">// Sabotage Day: all N keys in Bucket[3] → N steps!</div>
                    </div>
                  </div>

                  {/* Classroom Dialogue */}
                  <div className="lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3">
                    <h2 className="text-base font-bold text-sky-300 flex items-center gap-2">
                      <span>💬</span>
                      <span>Teacher&apos;s Desk: Barrackpore Lab Dialogue</span>
                    </h2>
                    <div className="space-y-3 text-xs sm:text-sm text-slate-300 border-l-2 border-cyan-500/40 pl-4 leading-relaxed">
                      <p>
                        <strong className="text-emerald-400">Swadeep:</strong>{" "}
                        <em>
                          &ldquo;Sir, every textbook prints <code className="font-mono text-cyan-300">O(1)</code> in bold for hash tables. Yet when I inserted keys <code className="font-mono">3, 14, 25, 36, ...</code> into <code className="font-mono">h(k) = k % 11</code>, my search loop slowed to a crawl!&rdquo;
                        </em>
                      </p>
                      <p>
                        <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                        <em>
                          &ldquo;Because <code className="font-mono">O(1)</code> is an <strong>expected average</strong> under the Simple Uniform Hashing Assumption (SUHA) and bounded load factor <code className="font-mono">α = N / M</code>—never an unconditional worst-case promise for deterministic modulo! Every key <code className="font-mono">3 + 11·i</code> shares remainder 3, collapsing all N nodes into Bucket 3.&rdquo;
                        </em>
                      </p>
                      <p>
                        <strong className="text-sky-400">Tuhina:</strong>{" "}
                        <em>
                          &ldquo;And in C separate chaining, each <code className="font-mono">curr = curr-&gt;next</code> hops across scattered <code className="font-mono">malloc()</code> heap addresses, causing CPU cache misses on top of the <code className="font-mono">O(N)</code> chain scan!&rdquo;
                        </em>
                      </p>
                      <p>
                        <strong className="text-amber-300">Abhronila:</strong>{" "}
                        <em>
                          &ldquo;Wait—what if we just double <code className="font-mono">M</code> when <code className="font-mono">α &gt; 0.75</code>? Does resizing alone stop an attacker?&rdquo;
                        </em>
                      </p>
                      <p>
                        <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                        <em>
                          &ldquo;Not if the hash function stays predictable! In HashDoS attacks, crafted keys share high powers of 2 or full string hashes (like <code className="font-mono">&quot;Aa&quot;</code> and <code className="font-mono">&quot;BB&quot;</code> in base 31). Resizing controls <code className="font-mono">α</code> for normal traffic, while a <strong>secret runtime seed</strong> (SipHash / SplitMix64) hides bucket indices from attackers, and <strong>bucket treeification</strong> caps any overloaded chain at <code className="font-mono text-emerald-300">O(log N)</code>.&rdquo;
                        </em>
                      </p>
                      <p>
                        <strong className="text-indigo-300">Debangshu:</strong>{" "}
                        <em>
                          &ldquo;And in C, don&apos;t forget <code className="font-mono text-rose-300">-15 % 11 == -4</code>! If we don&apos;t normalize negative remainders before indexing <code className="font-mono">buckets[idx]</code>, we read out-of-bounds memory before we even reach the chain.&rdquo;
                        </em>
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. INTERACTIVE TOPIC-SPECIFIC VISUALIZER: HASH BUCKET DEGRADATION LAB */}
                <div className="bg-slate-950/90 border border-cyan-500/30 rounded-2xl p-5 sm:p-6 space-y-5 shadow-inner">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
                    <div>
                      <h2 className="text-lg sm:text-xl font-bold text-cyan-300 flex items-center gap-2">
                        <span>🔬</span>
                        <span>Adversarial Hash Collision &amp; Load-Factor Degradation Lab</span>
                      </h2>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">
                        Compare uniform key spread, adversarial <code className="text-rose-300">k = 3 + M·i</code> chain collapse, and seeded avalanche defense
                      </p>
                    </div>

                    {/* Live Complexity Regime Badge */}
                    <div
                      className={`px-3.5 py-1.5 rounded-xl border text-xs font-mono font-bold ${
                        simMetrics.isDegraded
                          ? "bg-rose-950/60 border-rose-500/50 text-rose-300"
                          : "bg-emerald-950/60 border-emerald-500/50 text-emerald-300"
                      }`}
                    >
                      {simMetrics.isDegraded
                        ? `⚠️ Degraded Regime: Max Chain = ${simMetrics.maxChain} (Toward O(N))`
                        : `✅ Healthy Regime: Max Chain = ${simMetrics.maxChain} (Average O(1))`}
                    </div>
                  </div>

                  {/* Mode & Capacity Controls */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                    <div className="lg:col-span-7 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleModeSwitch("uniform")}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                          hashMode === "uniform"
                            ? "bg-emerald-600 border-emerald-400 text-slate-950"
                            : "bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500"
                        }`}
                      >
                        1. Uniform Spread (k % M)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleModeSwitch("adversarial")}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                          hashMode === "adversarial"
                            ? "bg-rose-600 border-rose-400 text-white"
                            : "bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500"
                        }`}
                      >
                        2. Adversarial Attack (k = 3 + M·i)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleModeSwitch("seeded")}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                          hashMode === "seeded"
                            ? "bg-cyan-500 border-cyan-300 text-slate-950"
                            : "bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500"
                        }`}
                      >
                        3. Seeded Avalanche Defense
                      </button>
                    </div>

                    <div className="lg:col-span-5 flex flex-wrap items-center justify-start lg:justify-end gap-2 text-xs font-mono">
                      <span className="text-slate-400">Table M:</span>
                      {[7, 11, 17, 23].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => handleChangeCapacity(m)}
                          className={`px-2.5 py-1.5 rounded-lg border transition cursor-pointer ${
                            capacity === m
                              ? "bg-sky-950 border-sky-400 text-sky-200 font-bold"
                              : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                          }`}
                        >
                          M={m}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Live Metrics Bar */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono text-center">
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <div className="text-[10px] uppercase text-slate-400">Keys (N)</div>
                      <div className="text-lg font-bold text-cyan-300">{storedKeys.length}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <div className="text-[10px] uppercase text-slate-400">Buckets (M)</div>
                      <div className="text-lg font-bold text-sky-300">{capacity}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <div className="text-[10px] uppercase text-slate-400">Load α = N/M</div>
                      <div
                        className={`text-lg font-bold ${
                          simMetrics.loadFactor > 0.75 ? "text-amber-300" : "text-emerald-300"
                        }`}
                      >
                        {simMetrics.loadFactor.toFixed(2)}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <div className="text-[10px] uppercase text-slate-400">Max Chain</div>
                      <div
                        className={`text-lg font-bold ${
                          simMetrics.maxChain >= 4 ? "text-rose-400" : "text-emerald-300"
                        }`}
                      >
                        {simMetrics.maxChain}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 col-span-2 sm:col-span-1">
                      <div className="text-[10px] uppercase text-slate-400">Avg Active Chain</div>
                      <div className="text-lg font-bold text-indigo-300">
                        {simMetrics.avgActiveChain.toFixed(2)}
                      </div>
                    </div>
                  </div>

                  {/* Bucket Chains Visualization */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400">
                      <span>
                        Bucket Array (<code className="text-cyan-300">buckets[0..{capacity - 1}]</code>):
                      </span>
                      <span>
                        Formula:{" "}
                        <code className="text-amber-300">
                          {hashMode === "seeded"
                            ? `avalanche(key ^ 0x${saltSeed.toString(16)}) % ${capacity}`
                            : `((key % ${capacity}) + ${capacity}) % ${capacity}`}
                        </code>
                      </span>
                    </div>

                    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-2 max-h-[320px] overflow-y-auto">
                      {simMetrics.buckets.map((chain, bIdx) => {
                        const isProbeBucket = probeTrace && probeTrace.bucket === bIdx;
                        const isOverloaded = chain.length >= 4;
                        return (
                          <div
                            key={bIdx}
                            className={`flex flex-wrap items-center gap-2 p-2 rounded-lg border transition-colors ${
                              isProbeBucket
                                ? "bg-cyan-950/50 border-cyan-400/70"
                                : isOverloaded
                                ? "bg-rose-950/25 border-rose-500/40"
                                : "bg-slate-950/70 border-slate-800/80"
                            }`}
                          >
                            <span className="w-16 shrink-0 font-mono text-xs font-bold text-slate-400">
                              [{String(bIdx).padStart(2, "0")}] →
                            </span>
                            {chain.length === 0 ? (
                              <span className="font-mono text-xs text-slate-600 italic">NULL</span>
                            ) : (
                              <div className="flex flex-wrap items-center gap-1.5">
                                {chain.map((k, nodeIdx) => {
                                  const isMatch = isProbeBucket && probeTrace.key === k;
                                  return (
                                    <React.Fragment key={k}>
                                      <span
                                        className={`px-2.5 py-1 rounded-md font-mono text-xs font-semibold border ${
                                          isMatch
                                            ? "bg-emerald-500 text-slate-950 border-emerald-300 shadow"
                                            : isOverloaded
                                            ? "bg-rose-950/80 text-rose-200 border-rose-500/50"
                                            : "bg-slate-900 text-cyan-200 border-slate-700"
                                        }`}
                                      >
                                        {k}
                                      </span>
                                      {nodeIdx < chain.length - 1 && (
                                        <span className="text-slate-500 font-mono text-xs">→</span>
                                      )}
                                    </React.Fragment>
                                  );
                                })}
                                <span className="text-slate-600 font-mono text-[11px] ml-1">→ NULL</span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Interactive Action Bar */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="number"
                        value={customKeyInput}
                        onChange={(e) => setCustomKeyInput(e.target.value)}
                        placeholder="Key (e.g. -15)"
                        className="w-32 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-cyan-200 focus:outline-none focus:border-cyan-400"
                      />
                      <button
                        type="button"
                        onClick={handleInsertCustom}
                        className="px-3 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs transition cursor-pointer"
                      >
                        + Insert Key
                      </button>
                      <button
                        type="button"
                        onClick={handleInsertUniformKey}
                        className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 font-semibold text-xs transition cursor-pointer"
                      >
                        + Random Key
                      </button>
                      <button
                        type="button"
                        onClick={handleInjectAdversarialBurst}
                        className="px-3 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-200 border border-rose-500/50 font-semibold text-xs transition cursor-pointer"
                      >
                        +5 Adversarial Keys
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center md:justify-end gap-2">
                      <input
                        type="number"
                        value={probeKeyInput}
                        onChange={(e) => setProbeKeyInput(e.target.value)}
                        placeholder="Search key"
                        className="w-28 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-amber-200 focus:outline-none focus:border-amber-400"
                      />
                      <button
                        type="button"
                        onClick={handleProbeSearch}
                        className="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition cursor-pointer"
                      >
                        Trace Lookup
                      </button>
                      <button
                        type="button"
                        onClick={handleRotateSeed}
                        className="px-3 py-2 rounded-xl bg-sky-950/80 hover:bg-sky-900 text-sky-200 border border-sky-500/50 font-semibold text-xs transition cursor-pointer"
                      >
                        Rotate Secret Seed
                      </button>
                    </div>
                  </div>

                  {/* Live Log */}
                  <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 font-mono text-xs text-cyan-300 flex flex-wrap items-center justify-between gap-2">
                    <span>ℹ️ {labStatus}</span>
                    {probeTrace && (
                      <span className="px-2.5 py-0.5 rounded-md bg-slate-950 border border-slate-700 text-amber-300">
                        Comparisons: {probeTrace.steps} / {probeTrace.chainLength} in Bucket [{probeTrace.bucket}]
                      </span>
                    )}
                  </div>
                </div>

                {/* 3. CLEAR MECHANICS CARDS & CORNER CASES */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2.5">
                    <h3 className="text-base font-bold text-emerald-400 flex items-center gap-2">
                      <span>1️⃣</span>
                      <span>Why Average O(1) Works (SUHA + Load Control)</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Under the Simple Uniform Hashing Assumption, N keys spread evenly across M buckets so the expected chain length is <code className="font-mono text-cyan-300">α = N / M</code>. Geometric doubling (<code className="font-mono">M → 2M + 1</code>) whenever <code className="font-mono">α &gt; 0.75</code> bounds average lookup to <code className="font-mono">Θ(1 + α) = O(1)</code> and keeps resize amortized at <code className="font-mono">O(1)</code>.
                    </p>
                  </div>

                  <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2.5">
                    <h3 className="text-base font-bold text-rose-400 flex items-center gap-2">
                      <span>2️⃣</span>
                      <span>How HashDoS Breaks O(1) into O(N) &amp; Θ(N²)</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      If an attacker knows the unseeded hash formula, crafted inputs (arithmetic progressions <code className="font-mono">c + i·M</code> or polynomial cancellation pairs like <code className="font-mono">&quot;Aa&quot;</code> vs <code className="font-mono">&quot;BB&quot;</code>) collapse all N keys into a single bucket. Duplicate checks on insert then sum <code className="font-mono">0 + 1 + ... + (N-1) = Θ(N²)</code>!
                    </p>
                  </div>

                  <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-2.5">
                    <h3 className="text-base font-bold text-cyan-400 flex items-center gap-2">
                      <span>3️⃣</span>
                      <span>Production Defenses: Keyed Mixing &amp; Treeification</span>
                    </h3>
                    <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                      <li>
                        <strong className="text-cyan-200">Per-Process Secret Seed (SipHash / SplitMix64):</strong> External callers cannot compute colliding key families without the runtime seed.
                      </li>
                      <li>
                        <strong className="text-cyan-200">Bucket Treeification (Java HashMap):</strong> Converting chains of length &ge; 8 into Red-Black Trees caps worst-case bucket operations at <code className="font-mono">O(log N)</code>.
                      </li>
                      <li>
                        <strong className="text-cyan-200">Cuckoo / Static Perfect Hashing:</strong> Guarantees strict <code className="font-mono">O(1)</code> worst-case lookups when real-time latency SLAs disallow tail spikes.
                      </li>
                    </ul>
                  </div>

                  <div className="bg-slate-950/80 border border-amber-500/30 rounded-2xl p-5 space-y-2.5">
                    <h3 className="text-base font-bold text-amber-300 flex items-center gap-2">
                      <span>⚠️</span>
                      <span>Critical C Corner Cases &amp; Traps</span>
                    </h3>
                    <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside leading-relaxed">
                      <li>
                        <strong className="text-amber-200">Negative Modulo Bug:</strong> In C, <code className="font-mono">-15 % 11 == -4</code>. Always normalize via <code className="font-mono">((k % M) + M) % M</code> or unsigned hashing.
                      </li>
                      <li>
                        <strong className="text-amber-200">Power-of-2 Stride Trap:</strong> <code className="font-mono">k &amp; (M - 1)</code> ignores upper bits—aligned pointers (multiples of 8) leave 7/8 of buckets empty without bit-mixing.
                      </li>
                      <li>
                        <strong className="text-amber-200">Open-Addressing Tombstones:</strong> Deleting repeatedly without rehashing leaves <code className="font-mono">DELETED</code> markers that degrade probes toward <code className="font-mono">O(N)</code> even at low active N.
                      </li>
                      <li>
                        <strong className="text-amber-200">Additive Resize Trap:</strong> Growing <code className="font-mono">M += 10</code> instead of doubling <code className="font-mono">2M</code> degrades N insertions to <code className="font-mono">Θ(N²)</code>.
                      </li>
                    </ul>
                  </div>
                </div>

                {/* 4. COMPLEXITY SUMMARY TABLE */}
                <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 overflow-x-auto">
                  <h3 className="text-base font-bold text-sky-300 mb-3 flex items-center gap-2">
                    <span>📊</span>
                    <span>Complexity Summary: Average O(1) vs Degraded Regimes</span>
                  </h3>
                  <table className="w-full text-left border-collapse text-xs font-mono">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400">
                        <th className="py-2 pr-4">Hashing Regime / Policy</th>
                        <th className="py-2 pr-4">Average Search</th>
                        <th className="py-2 pr-4">Worst-Case Search</th>
                        <th className="py-2 pr-4">N Sequential Inserts</th>
                        <th className="py-2">Auxiliary Space</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70 text-slate-200">
                      <tr>
                        <td className="py-2.5 pr-4 text-emerald-300">Uniform + Geometric Rehash (α &le; 0.75)</td>
                        <td className="py-2.5 pr-4">O(1)</td>
                        <td className="py-2.5 pr-4 text-amber-300">O(N) (rare)</td>
                        <td className="py-2.5 pr-4">O(N) amortized</td>
                        <td className="py-2.5">O(N + M)</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-4 text-rose-300">Adversarial Collisions (Unseeded Modulo)</td>
                        <td className="py-2.5 pr-4 text-rose-300">Degrades to O(N)</td>
                        <td className="py-2.5 pr-4 text-rose-400">Θ(N)</td>
                        <td className="py-2.5 pr-4 text-rose-400">Θ(N²)</td>
                        <td className="py-2.5">O(N + M)</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-4 text-cyan-300">Keyed / Seeded Avalanche + Rehash</td>
                        <td className="py-2.5 pr-4">O(1)</td>
                        <td className="py-2.5 pr-4 text-emerald-300">O(1) expected</td>
                        <td className="py-2.5 pr-4">O(N) expected</td>
                        <td className="py-2.5">O(N + M)</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-4 text-sky-300">Treeified Buckets (Chain &ge; 8 → RB-Tree)</td>
                        <td className="py-2.5 pr-4">O(1)</td>
                        <td className="py-2.5 pr-4 text-emerald-300">O(log N)</td>
                        <td className="py-2.5 pr-4">O(N log N) worst</td>
                        <td className="py-2.5">O(N + M)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* PRESERVED PRACTICAL LAB PROJECTS TEMPLATE */}
        <CProjectAnswerTemplateEnhanced data={enhancedData} />

        {/* ADDITIONAL TOPIC 6 RESOURCES: C DEMO, 25 MCQs, STUDY NOTE & MENTOR */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-14 space-y-10">
          <section ref={addRef} className="reveal-section space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
              <span>🛠️</span>
              <span>Runnable C Benchmark: Uniform O(1) vs Adversarial O(N) &amp; Seeded Defense</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Compile with <code className="font-mono text-cyan-300">gcc -Wall -Wextra -Werror ClassroomLabDialogueSukantaSirDemo.c</code> to observe exact probe counts across 200 keys and verify zero-leak heap teardown.
            </p>
            <EditableCCodeBlock
              code={demoCode}
              initialCode={demoCode}
              title="ClassroomLabDialogueSukantaSirDemo.c"
            />
          </section>

          <section ref={addRef} className="reveal-section">
            <FAQTemplate
              title="Topic 6 Assessment: Worst-Case O(n) Hash Degradation vs Average O(1) (25 MCQs)"
              questions={questions}
            />
          </section>

          <section ref={addRef} className="reveal-section">
            <PlainTextPrint
              content={noteText}
              filename="topic6_hash_degradation_note.txt"
              title="Printable Study Note: Worst-Case O(n) Hash Table Degradation vs Average O(1)"
            />
          </section>

          <section ref={addRef} className="reveal-section">
            <Teacher />
          </section>
        </div>
      </div>
    </>
  );
}
