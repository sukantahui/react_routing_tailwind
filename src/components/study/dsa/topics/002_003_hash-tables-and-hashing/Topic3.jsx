import React, { useEffect, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic3_files/topic3_questions";
import noteText from "./topic3_files/topic3_note.txt?raw";
import demoCode from "./topic3_files/LoadFactorManagementMonitoringDemo.c?raw";

const THRESHOLD = 0.75;
const PRESET_SEQUENCE = [5, 9, 13, 14, 21, 6, -3];

function hashIndex(key, capacity) {
  const rem = key % capacity;
  return rem < 0 ? rem + capacity : rem;
}

function createEmptyBuckets(capacity) {
  return Array.from({ length: capacity }, () => []);
}

export default function Topic3() {
  const sectionRefs = useRef([]);

  // Interactive Load Factor & Rehash Simulator State
  const [capacity, setCapacity] = useState(4);
  const [buckets, setBuckets] = useState(() => createEmptyBuckets(4));
  const [keyCount, setKeyCount] = useState(0);
  const [rehashCount, setRehashCount] = useState(0);
  const [inputKey, setInputKey] = useState("");
  const [lastInsertedKey, setLastInsertedKey] = useState(null);
  const [rehashReport, setRehashReport] = useState(null);
  const [presetCursor, setPresetCursor] = useState(0);
  const [eventLog, setEventLog] = useState([
    "Initialized empty hash table with m = 4 buckets and threshold alpha = 0.75."
  ]);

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

  const pushLog = (msg) => {
    setEventLog((prev) => [msg, ...prev].slice(0, 6));
  };

  const insertKeyIntoSimulator = (rawKey) => {
    const key = Number.parseInt(rawKey, 10);
    if (Number.isNaN(key)) return;

    const currentIdx = hashIndex(key, capacity);
    const alreadyExists = buckets[currentIdx].includes(key);

    if (alreadyExists) {
      setLastInsertedKey(key);
      setRehashReport(null);
      pushLog(
        `[UPDATE] Key ${key} already exists in bucket[${currentIdx}]. n stays ${keyCount}; alpha remains ${(
          keyCount / capacity
        ).toFixed(2)}.`
      );
      return;
    }

    const nextCount = keyCount + 1;
    const nextAlpha = nextCount / capacity;

    // Insert into current bucket array first
    const updatedBuckets = buckets.map((chain, i) =>
      i === currentIdx ? [key, ...chain] : [...chain]
    );

    if (nextAlpha >= THRESHOLD) {
      const oldM = capacity;
      const newM = oldM * 2;
      const newBuckets = createEmptyBuckets(newM);
      const migrations = [];

      // Relocate every key from oldM buckets into newM buckets
      for (let oldIdx = 0; oldIdx < oldM; oldIdx++) {
        for (const k of updatedBuckets[oldIdx]) {
          const newIdx = hashIndex(k, newM);
          newBuckets[newIdx].push(k);
          migrations.push({
            key: k,
            oldIdx,
            newIdx,
            moved: oldIdx !== newIdx
          });
        }
      }

      setCapacity(newM);
      setBuckets(newBuckets);
      setKeyCount(nextCount);
      setRehashCount((prev) => prev + 1);
      setLastInsertedKey(key);
      setRehashReport({
        triggerKey: key,
        oldM,
        newM,
        triggerAlpha: nextAlpha,
        newAlpha: nextCount / newM,
        migrations
      });
      pushLog(
        `[REHASH #${rehashCount + 1}] Inserted ${key} -> bucket[${currentIdx}] (mod ${oldM}), alpha hit ${nextAlpha.toFixed(
          2
        )} >= ${THRESHOLD.toFixed(2)}. Resized m: ${oldM} -> ${newM} (new alpha = ${(
          nextCount / newM
        ).toFixed(3)}).`
      );
    } else {
      setBuckets(updatedBuckets);
      setKeyCount(nextCount);
      setLastInsertedKey(key);
      setRehashReport(null);
      pushLog(
        `[INSERT] Key ${key} -> bucket[${currentIdx}] (${key} mod ${capacity} = ${currentIdx}) | n=${nextCount}, m=${capacity}, alpha=${nextAlpha.toFixed(
          2
        )}`
      );
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (inputKey.trim() === "") return;
    insertKeyIntoSimulator(inputKey.trim());
    setInputKey("");
  };

  const handleNextPreset = () => {
    const nextVal = PRESET_SEQUENCE[presetCursor % PRESET_SEQUENCE.length];
    insertKeyIntoSimulator(nextVal);
    setPresetCursor((prev) => prev + 1);
  };

  const handleDeleteKey = (keyToRemove) => {
    const idx = hashIndex(keyToRemove, capacity);
    if (!buckets[idx].includes(keyToRemove)) return;

    const updated = buckets.map((chain, i) =>
      i === idx ? chain.filter((k) => k !== keyToRemove) : chain
    );
    const nextCount = keyCount - 1;
    setBuckets(updated);
    setKeyCount(nextCount);
    setRehashReport(null);
    if (lastInsertedKey === keyToRemove) setLastInsertedKey(null);
    pushLog(
      `[DELETE] Removed key ${keyToRemove} from bucket[${idx}]. n=${nextCount}, m=${capacity}, alpha=${(
        nextCount / capacity
      ).toFixed(2)} (no shrink needed).`
    );
  };

  const handleReset = () => {
    setCapacity(4);
    setBuckets(createEmptyBuckets(4));
    setKeyCount(0);
    setRehashCount(0);
    setInputKey("");
    setLastInsertedKey(null);
    setRehashReport(null);
    setPresetCursor(0);
    setEventLog([
      "Table reset to initial capacity m = 4 buckets, n = 0, threshold alpha = 0.75."
    ]);
  };

  const alpha = keyCount / capacity;
  const gaugePercent = Math.min(100, Math.round(alpha * 100));
  const nextTriggerAt = Math.ceil(capacity * THRESHOLD);
  const keysUntilRehash = Math.max(0, nextTriggerAt - keyCount);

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
            <span>⚖️</span>
            <span>DSA Segment 2 · Topic 3</span>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Load Factor Management: Monitoring &alpha; = n/m, Dynamic Array Doubling, and Full Table Rehashing in C
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Why a fixed-size hash table slows down under crowding, why simply calling{" "}
            <code className="text-amber-300 font-mono">realloc()</code> breaks lookups, and how doubling capacity with full rehashing keeps average lookup at{" "}
            <code className="text-emerald-300 font-mono">O(1)</code>.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">
              Course Code: DSA-C-203
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">
              Center: Coder &amp; AccoTax (Barrackpore Lab)
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">
              Mentor: Sukanta Hui
            </span>
          </div>
        </header>

        {/* SECTION 2: PLAIN-ENGLISH ANALOGY & CLASSROOM DIALOGUE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                👨‍🏫
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher&apos;s Desk: Plain-English Analogy &amp; Classroom Dialogue
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Mentor Sukanta Hui with Swadeep, Tuhina, Abhronila &amp; Debangshu
                </p>
              </div>
            </div>

            <div className="space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base">
              {/* Plain-English Analogy */}
              <div className="bg-slate-950/75 border border-slate-800 rounded-xl p-5 space-y-3">
                <h3 className="text-cyan-400 font-bold flex items-center gap-2 text-base">
                  <span>🎒</span> Plain-English Analogy: The Growing Cubby Rack
                </h3>
                <p>
                  Imagine a busy coaching center locker room with{" "}
                  <strong className="text-sky-300">m = 4 numbered cubbies (0, 1, 2, 3)</strong>. Every student places their bag in cubby{" "}
                  <code className="text-cyan-300 font-mono">roll_no % 4</code>. When only 1 or 2 bags are stored (
                  <code className="text-emerald-300 font-mono">&alpha; = 0.25 or 0.50</code>), grabbing your bag takes one glance.
                </p>
                <p>
                  Once 3 bags sit in 4 cubbies (<code className="text-amber-300 font-mono">&alpha; = 3/4 = 0.75</code>), collisions pile up and students waste time digging through stacks. So the caretaker brings in a{" "}
                  <strong className="text-emerald-300">double-sized 8-cubby rack (m = 8)</strong>. Crucially, you cannot just tape cubbies 4–7 onto the end and leave old bags where they are—because Roll #5 belonged in cubby{" "}
                  <code className="font-mono text-amber-300">5 % 4 = 1</code> yesterday, whereas today on the 8-cubby rack,{" "}
                  <code className="font-mono text-cyan-300">5 % 8 = 5</code>! Every existing bag must be re-tagged and placed under{" "}
                  <code className="font-mono text-cyan-300">mod 8</code>.
                </p>
              </div>

              {/* Classroom Dialogue */}
              <div className="bg-slate-950/75 border border-slate-800 rounded-xl p-5 space-y-3">
                <h3 className="text-sky-400 font-bold flex items-center gap-2 text-base">
                  <span>💬</span> Barrackpore Lab Classroom Discussion
                </h3>
                <div className="space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1">
                  <p>
                    <strong className="text-emerald-400">Swadeep:</strong>{" "}
                    <em>
                      &quot;Sir, in C we already know <code className="font-mono text-cyan-300">realloc()</code> grows a dynamic array. Why can&apos;t we just call <code className="font-mono text-amber-300">realloc(buckets, 2 * m)</code> and memset the new half to NULL?&quot;
                    </em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                    <em>
                      &quot;Great trap to catch early, Swadeep! Suppose key 5 was placed at <code className="font-mono">5 % 4 = 1</code>. After doubling m to 8, <code className="font-mono">ht_search(5)</code> looks at <code className="font-mono">5 % 8 = 5</code>. If key 5 is still sitting in bucket 1, search checks empty bucket 5 and falsely says &lsquo;Not Found&rsquo;!&quot;
                    </em>
                  </p>
                  <p>
                    <strong className="text-sky-400">Tuhina:</strong>{" "}
                    <em>
                      &quot;Oh! So every single existing key has to be re-hashed with the new modulus <code className="font-mono">newM</code>—some keys stay put (like <code className="font-mono">9 % 4 = 1</code> and <code className="font-mono">9 % 8 = 1</code>), while others jump to <code className="font-mono">oldIdx + oldM</code> (like <code className="font-mono">5: 1 → 5</code>)!&quot;
                    </em>
                  </p>
                  <p>
                    <strong className="text-amber-300">Abhronila:</strong>{" "}
                    <em>
                      &quot;Wait—if rehashing visits all <code className="font-mono">n</code> keys, doesn&apos;t that ruin our <code className="font-mono">O(1)</code> insert speed?&quot;
                    </em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                    <em>
                      &quot;Only for that one rare resize step! Because we <strong>double</strong> m each time (4 → 8 → 16 → 32), the gaps between rehashes also double. Summing all node moves for N inserts gives <code className="font-mono">4 + 8 + ... + N &lt; 2N</code>—so averaged over N inserts, each insert still pays <code className="font-mono text-emerald-300">O(1) amortized</code>!&quot;
                    </em>
                  </p>
                  <p>
                    <strong className="text-indigo-300">Debangshu:</strong>{" "}
                    <em>
                      &quot;And in C, during rehash we shouldn&apos;t <code className="font-mono">malloc</code> brand-new nodes—we just save <code className="font-mono">curr-&gt;next</code>, relink the existing heap <code className="font-mono">Node*</code> into <code className="font-mono">newBuckets[newIdx]</code>, and <code className="font-mono">free()</code> only the old bucket pointer array!&quot;
                    </em>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE LOAD FACTOR & REHASH SIMULATOR */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🔬</span> Interactive Load Factor (&alpha; = n / m) &amp; Rehash Simulator
                </h2>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  Start at m = 4 · Watch &alpha; climb toward 0.75 · Observe automatic 2&times; resize &amp; mod newM key migration
                </p>
              </div>

              {/* Telemetry Badges */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400">
                  Keys (n): <strong className="text-white">{keyCount}</strong>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400">
                  Buckets (m): <strong className="text-white">{capacity}</strong>
                </div>
                <div
                  className={`px-3 py-1.5 rounded-lg bg-slate-950 border text-xs font-mono ${
                    alpha >= 0.5
                      ? "border-amber-500/60 text-amber-300"
                      : "border-emerald-500/50 text-emerald-300"
                  }`}
                >
                  &alpha; = n/m: <strong className="text-white">{alpha.toFixed(3)}</strong>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-amber-300">
                  Rehashes: <strong className="text-white">{rehashCount}</strong>
                </div>
              </div>
            </div>

            {/* Load Factor Gauge Bar */}
            <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="text-slate-300">
                  Load Factor Gauge: <strong className="text-cyan-300">{keyCount} / {capacity} = {alpha.toFixed(3)}</strong>
                </span>
                <span className="text-amber-300">
                  Threshold = 0.75 ({keysUntilRehash} insert{keysUntilRehash === 1 ? "" : "s"} until next 2&times; resize to m = {capacity * 2})
                </span>
              </div>
              <div className="relative h-4 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                <div
                  className={`h-full transition-all duration-300 rounded-full ${
                    alpha >= 0.5
                      ? "bg-gradient-to-r from-cyan-500 to-amber-400"
                      : "bg-gradient-to-r from-emerald-500 to-cyan-400"
                  }`}
                  style={{ width: `${gaugePercent}%` }}
                />
                {/* 0.75 threshold line */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]"
                  style={{ left: "75%" }}
                  title="Threshold alpha = 0.75"
                />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-slate-500">
                <span>0.00 (Empty)</span>
                <span>0.50 (Healthy)</span>
                <span className="text-amber-400 font-bold">0.75 (Auto-Rehash Trigger)</span>
                <span>1.00</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
                <input
                  type="number"
                  value={inputKey}
                  onChange={(e) => setInputKey(e.target.value)}
                  placeholder="Enter int key"
                  className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-400 font-mono w-32"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 cursor-pointer"
                >
                  + Insert Key
                </button>
              </form>

              <button
                type="button"
                onClick={handleNextPreset}
                className="px-4 py-2 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-slate-950 font-bold text-sm transition-all cursor-pointer"
              >
                Step Preset (Next: {PRESET_SEQUENCE[presetCursor % PRESET_SEQUENCE.length]})
              </button>

              <div className="flex flex-wrap items-center gap-1.5">
                {[5, 9, 13, 14, 21].map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => insertKeyIntoSimulator(k)}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-mono text-sky-300 transition-colors cursor-pointer"
                    title={`Insert key ${k}`}
                  >
                    +{k}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="ml-auto px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700 transition-colors cursor-pointer"
              >
                Reset (m = 4)
              </button>
            </div>

            {/* Rehash Migration Diff Banner (appears right when a rehash happens!) */}
            {rehashReport && (
              <div className="bg-amber-950/30 border border-amber-500/50 rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-sm font-bold text-amber-300 flex items-center gap-2">
                    <span>⚡</span>
                    <span>
                      Rehash Triggered by Key {rehashReport.triggerKey}: m doubled{" "}
                      {rehashReport.oldM} → {rehashReport.newM} (&alpha; dropped{" "}
                      {rehashReport.triggerAlpha.toFixed(2)} →{" "}
                      {rehashReport.newAlpha.toFixed(3)})
                    </span>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 border border-amber-500/40">
                    All {rehashReport.migrations.length} keys re-indexed under mod {rehashReport.newM}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                  {rehashReport.migrations.map((item) => (
                    <div
                      key={item.key}
                      className={`px-3 py-2 rounded-lg border font-mono text-xs flex items-center justify-between ${
                        item.moved
                          ? "bg-slate-950/90 border-amber-500/50 text-amber-200"
                          : "bg-slate-950/90 border-emerald-500/40 text-emerald-200"
                      }`}
                    >
                      <span>
                        key <strong>{item.key}</strong>: {item.oldIdx} → {item.newIdx}
                      </span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                          item.moved
                            ? "bg-amber-500/20 text-amber-300"
                            : "bg-emerald-500/20 text-emerald-300"
                        }`}
                      >
                        {item.moved ? "MOVED" : "STAYED"}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Why did some keys move while others stayed? Under{" "}
                  <code className="font-mono text-cyan-300">mod {rehashReport.oldM}</code>, keys in bucket{" "}
                  <code className="font-mono">i</code> satisfy{" "}
                  <code className="font-mono">k = q &times; {rehashReport.oldM} + i</code>. When capacity doubles to{" "}
                  <code className="font-mono text-cyan-300">{rehashReport.newM}</code>, even quotients{" "}
                  <code className="font-mono">q</code> stay at <code className="font-mono">i</code>, while odd quotients{" "}
                  <code className="font-mono">q</code> jump to <code className="font-mono">i + {rehashReport.oldM}</code>!
                </p>
              </div>
            )}

            {/* Live Bucket Array Visualizer */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <span>
                  Heap Bucket Array: <code className="text-cyan-400 normal-case">Node *buckets[{capacity}]</code>
                </span>
                <span className="font-mono text-[11px] text-slate-500 normal-case">
                  Click &times; on a key pill to delete and test &alpha; drop
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                {buckets.map((chain, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-2.5 p-2.5 rounded-xl border transition-all ${
                      chain.length > 1
                        ? "bg-slate-900/90 border-amber-500/40"
                        : chain.length === 1
                        ? "bg-slate-900/80 border-cyan-500/30"
                        : "bg-slate-950/60 border-slate-800/80"
                    }`}
                  >
                    <div className="shrink-0 w-20 px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 text-center font-mono text-xs text-sky-300">
                      [{idx}]
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 min-h-[28px]">
                      {chain.length === 0 ? (
                        <span className="text-xs font-mono text-slate-600">NULL</span>
                      ) : (
                        chain.map((k, nodePos) => {
                          const isNewest = k === lastInsertedKey;
                          return (
                            <React.Fragment key={k}>
                              <span
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono border ${
                                  isNewest
                                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                                    : "bg-slate-800 border-slate-700 text-slate-200"
                                }`}
                                title={`hashIndex(${k}, ${capacity}) = ${idx}`}
                              >
                                <span>{k}</span>
                                <span className="text-[10px] text-slate-400">
                                  ({k}%{capacity}={idx})
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteKey(k)}
                                  className="text-slate-400 hover:text-rose-400 font-bold cursor-pointer"
                                  aria-label={`Delete key ${k}`}
                                >
                                  &times;
                                </button>
                              </span>
                              {nodePos < chain.length - 1 && (
                                <span className="text-cyan-600 text-xs font-mono">→</span>
                              )}
                            </React.Fragment>
                          );
                        })
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Event Trace Log */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-1.5 font-mono text-xs">
              <div className="text-[11px] uppercase tracking-wider text-slate-500">
                Execution Trace Log
              </div>
              {eventLog.map((entry, idx) => (
                <div
                  key={idx}
                  className={
                    idx === 0
                      ? entry.startsWith("[REHASH")
                        ? "text-amber-300 font-semibold"
                        : "text-cyan-300 font-semibold"
                      : "text-slate-500"
                  }
                >
                  {entry}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: CORE MECHANICS CARDS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>⚙️</span> Core Mechanics: Load Factor, Doubling &amp; Rehashing
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
                <span>1️⃣</span> Monitoring &alpha; = n / m
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                The load factor <code className="text-cyan-300 font-mono">&alpha; = n / m</code> measures average keys per bucket. In Separate Chaining, expected search time is{" "}
                <code className="font-mono text-emerald-300">O(1 + &alpha;)</code>. In Open Addressing, probes blow up near{" "}
                <code className="font-mono text-amber-300">1 / (1 - &alpha;)</code> as{" "}
                <code className="font-mono">&alpha; → 1.0</code>.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>
                  Always cast in C: <code className="font-mono text-slate-300">(double)ht-&gt;size / ht-&gt;capacity</code> (integer <code className="font-mono">3 / 4</code> truncates to <code className="font-mono">0</code>!).
                </li>
                <li>
                  Typical threshold: <code className="font-mono text-amber-300">0.75</code> (or <code className="font-mono">0.50–0.70</code> for Open Addressing).
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-400 flex items-center gap-2">
                <span>2️⃣</span> Why Modulo Shifts on Resize
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Hash placement depends directly on <code className="font-mono text-sky-300">m</code>. Doubling{" "}
                <code className="font-mono">m → 2m</code> splits every old bucket <code className="font-mono">i</code> into two new buckets:{" "}
                <code className="font-mono text-emerald-300">i</code> and{" "}
                <code className="font-mono text-amber-300">i + m</code>.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>
                  <code className="font-mono text-slate-300">9 % 4 = 1</code> and <code className="font-mono text-emerald-300">9 % 8 = 1</code> (stays).
                </li>
                <li>
                  <code className="font-mono text-slate-300">5 % 4 = 1</code> but <code className="font-mono text-amber-300">5 % 8 = 5</code> (moves to <code className="font-mono">1 + 4</code>).
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                <span>3️⃣</span> Why 2&times; Doubling Gives O(1) Amortized
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Growing linearly (e.g., <code className="font-mono">+4</code> slots each time) causes{" "}
                <code className="font-mono">&Theta;(N&sup2;)</code> total rehash work across <code className="font-mono">N</code> inserts. Geometric doubling (<code className="font-mono">m → 2m</code>) spaces rehashes exponentially farther apart.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>
                  Total relocations for N inserts: <code className="font-mono text-emerald-300">4 + 8 + 16 + ... + N &lt; 2N</code>.
                </li>
                <li>
                  Total <code className="font-mono">O(N)</code> rehash work &divide; <code className="font-mono">N</code> inserts = <code className="font-mono text-emerald-300">O(1) amortized</code>.
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-amber-300 flex items-center gap-2">
                <span>4️⃣</span> Zero-Leak Node Relinking in C
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                During <code className="font-mono text-cyan-300">ht_rehash()</code>, allocate only the new pointer array with{" "}
                <code className="font-mono">calloc(newM, sizeof(Node *))</code>, then detach and relink existing{" "}
                <code className="font-mono">Node*</code> structs without calling <code className="font-mono">malloc</code> per node.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>
                  Always save <code className="font-mono text-slate-300">Node *nextNode = curr-&gt;next;</code> before modifying <code className="font-mono">curr-&gt;next</code>.
                </li>
                <li>
                  Free old <code className="font-mono">ht-&gt;buckets</code> only after migrating every chain.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 5: CORNER CASES & ENGINEERING PITFALLS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-amber-300 flex items-center gap-2">
            <span>⚠️</span> Corner Cases &amp; Production Pitfalls in C
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-900/80 border border-amber-500/30 rounded-xl p-5 space-y-2">
              <h3 className="text-sm font-bold text-amber-300 font-mono">
                1. Negative Keys in C Modulo (-3 % 4 == -3)
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                In C, <code className="font-mono">-3 % 4</code> returns <code className="font-mono text-rose-400">-3</code>, causing an out-of-bounds read at <code className="font-mono">buckets[-3]</code>. Normalize with{" "}
                <code className="font-mono text-emerald-300">int r = key % m; return (r &lt; 0) ? r + m : r;</code>.
              </p>
            </div>

            <div className="bg-slate-900/80 border border-amber-500/30 rounded-xl p-5 space-y-2">
              <h3 className="text-sm font-bold text-amber-300 font-mono">
                2. Duplicate Key Updates Must Not Increment n
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Updating an existing key overwrites <code className="font-mono">curr-&gt;value</code> in place. Because no new entry is added, <code className="font-mono">ht-&gt;size</code> stays constant and must not trigger a rehash.
              </p>
            </div>

            <div className="bg-slate-900/80 border border-amber-500/30 rounded-xl p-5 space-y-2">
              <h3 className="text-sm font-bold text-amber-300 font-mono">
                3. OOM Guard &amp; Capacity Overflow (INT_MAX / 2)
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                If <code className="font-mono">calloc()</code> returns <code className="font-mono">NULL</code>, keep the old <code className="font-mono">ht-&gt;buckets</code> intact instead of crashing or leaking data. Guard{" "}
                <code className="font-mono">ht-&gt;capacity &gt; INT_MAX / 2</code> before doubling.
              </p>
            </div>

            <div className="bg-slate-900/80 border border-amber-500/30 rounded-xl p-5 space-y-2">
              <h3 className="text-sm font-bold text-amber-300 font-mono">
                4. Tombstone Bloat &amp; Shrink Hysteresis
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                In Open Addressing, <code className="font-mono">DELETED</code> tombstones count toward probe load <code className="font-mono">(n + tombstones) / m</code> until a rehash clears them. If shrinking on delete, only halve near{" "}
                <code className="font-mono">&alpha; &lt; 0.25</code> to avoid double/halve thrashing.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 6: COMPLEXITY SUMMARY */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>📊</span> Complexity Summary (Bounded &alpha; &lt; 0.75)
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/80">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-950 text-cyan-300 font-mono uppercase text-xs border-b border-slate-800">
                <tr>
                  <th className="px-4 py-3">Operation</th>
                  <th className="px-4 py-3">Average / Amortized</th>
                  <th className="px-4 py-3">Worst Case</th>
                  <th className="px-4 py-3">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                <tr>
                  <td className="px-4 py-3 font-semibold text-sky-300">Insert (no rehash)</td>
                  <td className="px-4 py-3 font-mono text-emerald-300">O(1) expected</td>
                  <td className="px-4 py-3 font-mono text-amber-300">O(n)</td>
                  <td className="px-4 py-3">O(n) only if all keys collide into one chain</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-sky-300">Insert (with 2&times; rehash)</td>
                  <td className="px-4 py-3 font-mono text-emerald-300">O(1) amortized</td>
                  <td className="px-4 py-3 font-mono text-amber-300">O(n + m)</td>
                  <td className="px-4 py-3">Single resize step visits m buckets &amp; n nodes</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-sky-300">Search / Delete</td>
                  <td className="px-4 py-3 font-mono text-emerald-300">O(1 + &alpha;) = O(1)</td>
                  <td className="px-4 py-3 font-mono text-amber-300">O(n)</td>
                  <td className="px-4 py-3">Keeping &alpha; &lt; 0.75 bounds average chain &lt; 1</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-sky-300">Auxiliary Space</td>
                  <td className="px-4 py-3 font-mono text-cyan-300">O(n + m)</td>
                  <td className="px-4 py-3 font-mono text-cyan-300">O(n + m)</td>
                  <td className="px-4 py-3">During rehash: temporary O(2m) pointer array</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 7: CODE DEMO */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <span>🛠️</span> Runnable Production C Implementation
          </h2>
          <EditableCCodeBlock
            code={demoCode}
            initialCode={demoCode}
            title="LoadFactorManagementMonitoringDemo.c"
          />
        </section>

        {/* SECTION 8: FAQS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate
            title="Load Factor & Rehashing Mastery Quiz"
            subtitle="25 concept and C-implementation questions to test your grasp of alpha = n/m and dynamic resizing"
            questions={questions}
          />
        </section>

        {/* SECTION 9: PRINTABLE NOTE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic 3 Note: Load Factor Management & Dynamic Rehashing in C"
          />
        </section>

        {/* SECTION 10: MENTOR CARD */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <Teacher
            topicName="Load Factor Management & Rehashing in C"
            note="Never forget why a hash table needs full rehashing instead of realloc(): changing m changes every key's modulo bucket! Monitor alpha = n/m, double m geometrically for O(1) amortized inserts, and relink existing heap nodes cleanly with zero leaks."
          />
        </section>
      </div>
    </>
  );
}
