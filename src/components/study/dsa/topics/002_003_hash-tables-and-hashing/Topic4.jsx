import React, { useEffect, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic4_files/topic4_questions";
import noteText from "./topic4_files/topic4_note.txt?raw";
import demoCode from "./topic4_files/TombstoneDeletionPatternPreserDemo.c?raw";

const TABLE_SIZE = 8;

const hashFn = (k) => ((k % TABLE_SIZE) + TABLE_SIZE) % TABLE_SIZE;

function createEmptySlots() {
  return Array.from({ length: TABLE_SIZE }, (_, idx) => ({
    index: idx,
    state: "EMPTY", // "EMPTY" | "OCCUPIED" | "TOMBSTONE"
    key: null,
    home: null,
    wasDeleted: false, // Tracks deleted history so toggling Naive EMPTY <-> TOMBSTONE works live
  }));
}

function createInitialCollisionSlots() {
  const slots = createEmptySlots();
  slots[2] = { index: 2, state: "OCCUPIED", key: 10, home: 2, wasDeleted: false };
  slots[3] = { index: 3, state: "OCCUPIED", key: 18, home: 2, wasDeleted: false };
  return slots;
}

export default function Topic4() {
  const sectionRefs = useRef([]);

  // Simulator State
  const [slots, setSlots] = useState(createInitialCollisionSlots);
  const [deletionMode, setDeletionMode] = useState("TOMBSTONE"); // "TOMBSTONE" | "NAIVE_EMPTY"
  const [keyInput, setKeyInput] = useState("18");
  const [probeTrace, setProbeTrace] = useState([]);
  const [lastSearchedKey, setLastSearchedKey] = useState(null);
  const [simBanner, setSimBanner] = useState({
    type: "info",
    text: "Slots 2 (key 10) and 3 (key 18) are pre-loaded with a collision at h(k) = k % 8 = 2. Try Step 2: Delete Slot 2!",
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

  // Helper: evaluate search on a given slots array
  const runSearchOnSlots = (currentSlots, targetKey, modeLabel) => {
    const home = hashFn(targetKey);
    const trace = [];
    let foundIdx = -1;
    let brokenChain = false;

    for (let step = 0; step < TABLE_SIZE; step++) {
      const idx = (home + step) % TABLE_SIZE;
      const slot = currentSlots[idx];

      if (slot.state === "EMPTY") {
        // Check if targetKey actually exists elsewhere in the table (false negative detection)
        const hiddenSomewhere = currentSlots.some(
          (s) => s.state === "OCCUPIED" && s.key === targetKey
        );
        brokenChain = hiddenSomewhere;
        trace.push({
          idx,
          state: "EMPTY",
          action: hiddenSomewhere
            ? "Hit EMPTY (wiped deleted slot!) → STOP prematurely! Chain broken!"
            : "Hit EMPTY → STOP (key is not in table).",
          outcome: hiddenSomewhere ? "broken" : "stop",
        });
        break;
      }

      if (slot.state === "OCCUPIED") {
        if (slot.key === targetKey) {
          foundIdx = idx;
          trace.push({
            idx,
            state: "OCCUPIED",
            action: `Slot [${idx}] holds key ${slot.key} == ${targetKey} → FOUND!`,
            outcome: "found",
          });
          break;
        }
        trace.push({
          idx,
          state: "OCCUPIED",
          action: `Slot [${idx}] holds key ${slot.key} ≠ ${targetKey} → keep probing`,
          outcome: "skip",
        });
      } else if (slot.state === "TOMBSTONE") {
        trace.push({
          idx,
          state: "TOMBSTONE",
          action: `Slot [${idx}] is TOMBSTONE (DELETED) → bridge across & keep probing!`,
          outcome: "bridge",
        });
      }
    }

    setProbeTrace(trace);
    setLastSearchedKey(targetKey);

    if (foundIdx !== -1) {
      setSimBanner({
        type: "success",
        text: `[${modeLabel}] Search(${targetKey}) starting at h(${targetKey})=${home}: FOUND at Slot [${foundIdx}] in ${trace.length} probe(s)!`,
      });
    } else if (brokenChain) {
      setSimBanner({
        type: "error",
        text: `[${modeLabel}] Search(${targetKey}) FAILED at Slot [${trace[trace.length - 1].idx}]! Naive EMPTY severed the probe chain—key ${targetKey} is stranded further down!`,
      });
    } else {
      setSimBanner({
        type: "warn",
        text: `[${modeLabel}] Search(${targetKey}) starting at h(${targetKey})=${home}: NOT FOUND after ${trace.length} probe(s).`,
      });
    }
  };

  // Toggle between TOMBSTONE Marker and Naive EMPTY
  const handleToggleMode = (nextMode) => {
    if (nextMode === deletionMode) return;
    setDeletionMode(nextMode);

    const updatedSlots = slots.map((s) => {
      if (!s.wasDeleted) return s;
      if (nextMode === "NAIVE_EMPTY" && s.state === "TOMBSTONE") {
        return { ...s, state: "EMPTY" };
      }
      if (nextMode === "TOMBSTONE" && s.state === "EMPTY") {
        return { ...s, state: "TOMBSTONE" };
      }
      return s;
    });

    setSlots(updatedSlots);

    if (lastSearchedKey !== null) {
      runSearchOnSlots(
        updatedSlots,
        lastSearchedKey,
        nextMode === "TOMBSTONE" ? "TOMBSTONE Marker" : "Naive EMPTY"
      );
    } else {
      setProbeTrace([]);
      setSimBanner({
        type: nextMode === "TOMBSTONE" ? "info" : "warn",
        text:
          nextMode === "TOMBSTONE"
            ? "Switched to TOMBSTONE Marker mode: deleted slots keep a DELETED marker so lookups continue probing."
            : "Switched to Naive EMPTY mode: deleted slots become raw EMPTY—watch what happens when you search past a deleted slot!",
      });
    }
  };

  // Guided Scenario Buttons
  const handleStep1LoadCollision = () => {
    const fresh = createInitialCollisionSlots();
    setSlots(fresh);
    setProbeTrace([
      {
        idx: 2,
        state: "OCCUPIED",
        action: "Insert 10: h(10) = 10 % 8 = 2 → Slot [2] is EMPTY → placed at [2]",
        outcome: "found",
      },
      {
        idx: 3,
        state: "OCCUPIED",
        action: "Insert 18: h(18) = 18 % 8 = 2 → collision at [2] → probed to Slot [3]",
        outcome: "found",
      },
    ]);
    setLastSearchedKey(null);
    setKeyInput("18");
    setSimBanner({
      type: "info",
      text: "Step 1 Complete: Inserted 10 (Slot 2) and colliding key 18 (Slot 3). Both share home index h(k) = 2.",
    });
  };

  const handleDeleteKey = (targetKey) => {
    const home = hashFn(targetKey);
    const trace = [];
    let deletedIdx = -1;

    for (let step = 0; step < TABLE_SIZE; step++) {
      const idx = (home + step) % TABLE_SIZE;
      const slot = slots[idx];

      if (slot.state === "EMPTY") {
        trace.push({
          idx,
          state: "EMPTY",
          action: `Slot [${idx}] is EMPTY → STOP. Key ${targetKey} not found.`,
          outcome: "stop",
        });
        break;
      }

      if (slot.state === "OCCUPIED" && slot.key === targetKey) {
        deletedIdx = idx;
        trace.push({
          idx,
          state: deletionMode === "TOMBSTONE" ? "TOMBSTONE" : "EMPTY",
          action:
            deletionMode === "TOMBSTONE"
              ? `Found ${targetKey} at Slot [${idx}] → marked TOMBSTONE (DELETED) to preserve chain!`
              : `Found ${targetKey} at Slot [${idx}] → wiped to Naive EMPTY (WARNING: chain broken!).`,
          outcome: deletionMode === "TOMBSTONE" ? "bridge" : "broken",
        });
        break;
      }

      trace.push({
        idx,
        state: slot.state,
        action: `Slot [${idx}] (${slot.state === "TOMBSTONE" ? "TOMBSTONE" : `key=${slot.key}`}) → keep probing`,
        outcome: "skip",
      });
    }

    if (deletedIdx !== -1) {
      const nextSlots = slots.map((s, i) =>
        i === deletedIdx
          ? {
              ...s,
              state: deletionMode === "TOMBSTONE" ? "TOMBSTONE" : "EMPTY",
              key: null,
              home: null,
              wasDeleted: true,
            }
          : s
      );
      setSlots(nextSlots);
      setProbeTrace(trace);
      setLastSearchedKey(null);
      setSimBanner({
        type: deletionMode === "TOMBSTONE" ? "warn" : "error",
        text:
          deletionMode === "TOMBSTONE"
            ? `Deleted key ${targetKey} at Slot [${deletedIdx}] → marked TOMBSTONE. Now search for 18 or toggle Naive EMPTY to compare!`
            : `Naively deleted key ${targetKey} at Slot [${deletedIdx}] → set to EMPTY! Now try Search(18) to see the broken lookup chain.`,
      });
    } else {
      setProbeTrace(trace);
      setSimBanner({
        type: "warn",
        text: `Delete(${targetKey}): Key ${targetKey} was not found along probe chain from h(${targetKey}) = ${home}.`,
      });
    }
  };

  const handleInsertKey = (rawKey) => {
    const k = parseInt(rawKey, 10);
    if (Number.isNaN(k)) return;

    const home = hashFn(k);
    const trace = [];
    let firstTombIdx = -1;
    let duplicateIdx = -1;
    let emptyIdx = -1;

    for (let step = 0; step < TABLE_SIZE; step++) {
      const idx = (home + step) % TABLE_SIZE;
      const slot = slots[idx];

      if (slot.state === "OCCUPIED") {
        if (slot.key === k) {
          duplicateIdx = idx;
          trace.push({
            idx,
            state: "OCCUPIED",
            action: `Slot [${idx}] already holds key ${k} → already present (duplicate prevented!).`,
            outcome: "found",
          });
          break;
        }
        trace.push({
          idx,
          state: "OCCUPIED",
          action: `Slot [${idx}] occupied by ${slot.key} → keep probing`,
          outcome: "skip",
        });
      } else if (slot.state === "TOMBSTONE") {
        if (firstTombIdx === -1) {
          firstTombIdx = idx;
          trace.push({
            idx,
            state: "TOMBSTONE",
            action: `Slot [${idx}] is TOMBSTONE → remember [${idx}] as reusable, KEEP probing for duplicates!`,
            outcome: "bridge",
          });
        } else {
          trace.push({
            idx,
            state: "TOMBSTONE",
            action: `Slot [${idx}] is TOMBSTONE → keep probing until EMPTY`,
            outcome: "bridge",
          });
        }
      } else {
        emptyIdx = idx;
        trace.push({
          idx,
          state: "EMPTY",
          action:
            firstTombIdx !== -1
              ? `Reached EMPTY at [${idx}] → key ${k} confirmed absent! Reuse first tombstone [${firstTombIdx}].`
              : `Slot [${idx}] is EMPTY → insert key ${k} at [${idx}].`,
          outcome: "found",
        });
        break;
      }
    }

    if (duplicateIdx !== -1) {
      setProbeTrace(trace);
      setSimBanner({
        type: "info",
        text: `Insert(${k}): Key ${k} already exists at Slot [${duplicateIdx}]. Probing past tombstones prevented a duplicate!`,
      });
      return;
    }

    const targetIdx = firstTombIdx !== -1 ? firstTombIdx : emptyIdx;
    if (targetIdx === -1) {
      setProbeTrace(trace);
      setSimBanner({
        type: "error",
        text: `Insert(${k}) failed: Table is full (no EMPTY or TOMBSTONE slots available). Rehash needed!`,
      });
      return;
    }

    const nextSlots = slots.map((s, i) =>
      i === targetIdx
        ? { index: i, state: "OCCUPIED", key: k, home, wasDeleted: false }
        : s
    );
    setSlots(nextSlots);
    setProbeTrace(trace);
    setLastSearchedKey(null);
    setSimBanner({
      type: "success",
      text:
        firstTombIdx !== -1
          ? `Insert(${k}): Reused TOMBSTONE at Slot [${targetIdx}] after verifying no duplicate existed up to EMPTY!`
          : `Insert(${k}): Placed at Slot [${targetIdx}] (h(${k}) = ${home}).`,
    });
  };

  const handleRehashPurge = () => {
    const liveEntries = slots.filter((s) => s.state === "OCCUPIED");
    const clean = createEmptySlots();
    liveEntries.forEach((entry) => {
      const home = hashFn(entry.key);
      for (let step = 0; step < TABLE_SIZE; step++) {
        const idx = (home + step) % TABLE_SIZE;
        if (clean[idx].state === "EMPTY") {
          clean[idx] = {
            index: idx,
            state: "OCCUPIED",
            key: entry.key,
            home,
            wasDeleted: false,
          };
          break;
        }
      }
    });
    setSlots(clean);
    setProbeTrace([]);
    setLastSearchedKey(null);
    setSimBanner({
      type: "success",
      text: `Rehash Purge Complete: Re-inserted ${liveEntries.length} live key(s) into clean EMPTY slots. All tombstones cleared (t = 0)!`,
    });
  };

  const handleReset = () => {
    setSlots(createInitialCollisionSlots());
    setDeletionMode("TOMBSTONE");
    setKeyInput("18");
    setProbeTrace([]);
    setLastSearchedKey(null);
    setSimBanner({
      type: "info",
      text: "Simulator reset: Slots 2 (key 10) and 3 (key 18) ready. Delete Slot 2, then test Search(18) in both modes!",
    });
  };

  const activeCount = slots.filter((s) => s.state === "OCCUPIED").length;
  const tombstoneCount = slots.filter((s) => s.state === "TOMBSTONE").length;
  const effectiveLoad = ((activeCount + tombstoneCount) / TABLE_SIZE).toFixed(2);
  const trueLoad = (activeCount / TABLE_SIZE).toFixed(2);

  const probedIndexSet = new Map();
  probeTrace.forEach((step, order) => {
    probedIndexSet.set(step.idx, { order: order + 1, outcome: step.outcome });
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
        {/* SECTION 1: HEADER & METADATA */}
        <header ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg">
            <span>🪦</span>
            <span>DSA Segment 2 · Topic 4</span>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-amber-300 tracking-tight leading-tight">
            Tombstone Deletion Pattern: Preserving linear probe lookup chains while marking deleted slots
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Why simply erasing a deleted slot in an open-addressed hash table silently breaks future lookups—and how a three-state{" "}
            <code className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-amber-300 font-mono text-xs sm:text-sm">
              EMPTY / OCCUPIED / DELETED
            </code>{" "}
            marker keeps probe chains intact without moving elements.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">
              Module: Hash Tables &amp; Collision Resolution
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">
              Coder &amp; AccoTax · Barrackpore Lab
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">
              Mentor: Sukanta Hui
            </span>
          </div>
        </header>

        {/* SECTION 2: PLAIN-ENGLISH ANALOGY & TEACHER'S DESK */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-2xl">
                👨‍🏫
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher&apos;s Desk: The Lab Locker Analogy &amp; Classroom Dialogue
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Mentor: Sukanta Hui · Students: Swadeep, Tuhina, Abhronila &amp; Debangshu
                </p>
              </div>
            </div>

            {/* Plain-English Analogy */}
            <div className="bg-slate-950/75 border border-slate-800 rounded-xl p-5 space-y-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              <h3 className="text-amber-300 font-bold flex items-center gap-2 text-base">
                <span>🗄️</span> Plain-English Analogy: The &ldquo;Moved — Check Next Locker&rdquo; Sticky Note
              </h3>
              <p>
                Imagine our Barrackpore lab has <strong>8 lockers</strong> numbered{" "}
                <code className="text-cyan-300 font-mono">0</code> through{" "}
                <code className="text-cyan-300 font-mono">7</code>, and every student&apos;s home locker is{" "}
                <code className="text-cyan-300 font-mono">roll % 8</code>.
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300 list-disc list-inside">
                <li>
                  <strong className="text-cyan-300">Swadeep (Roll 10)</strong> computes{" "}
                  <code className="font-mono text-cyan-200">10 % 8 = 2</code> and takes <strong>Locker 2</strong>.
                </li>
                <li>
                  <strong className="text-emerald-300">Tuhina (Roll 18)</strong> also computes{" "}
                  <code className="font-mono text-emerald-200">18 % 8 = 2</code>. Locker 2 is taken, so linear probing slides her one step right into <strong>Locker 3</strong>.
                </li>
                <li>
                  Later, Swadeep finishes his lab and vacates <strong>Locker 2</strong>. If the caretaker wipes Locker 2 completely blank (<strong className="text-rose-400">Naive EMPTY</strong>), anyone looking for Tuhina starts at Locker 2, sees a spotless unused locker, and walks away thinking Tuhina never arrived—completely missing her in Locker 3!
                </li>
                <li>
                  Instead, the caretaker tapes a bright amber{" "}
                  <strong className="text-amber-300">TOMBSTONE (&ldquo;WAS OCCUPIED — KEEP CHECKING →&rdquo;)</strong>{" "}
                  card on Locker 2. Now search walks past Locker 2 to find Tuhina in Locker 3, while a new student can still peel off the card and reuse Locker 2!
                </li>
              </ul>
            </div>

            {/* Classroom Dialogue */}
            <div className="bg-slate-950/75 border border-slate-800 rounded-xl p-5 space-y-3">
              <h3 className="text-sky-400 font-bold flex items-center gap-2 text-base">
                <span>💬</span> Barrackpore Lab Classroom Discussion
              </h3>
              <div className="space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300 leading-relaxed">
                <p>
                  <strong className="text-emerald-400">Swadeep:</strong>{" "}
                  <em>
                    &ldquo;Sir, in Separate Chaining we just unlinked a node and called free(). Why can&apos;t we just reset a deleted array slot to EMPTY in Linear Probing?&rdquo;
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    &ldquo;Because in Open Addressing, colliding keys borrow neighboring slots! Every EMPTY slot acts as a STOP sign during search. If you erase Slot 2 to EMPTY, you cut the bridge to Tuhina&apos;s key sitting at Slot 3.&rdquo;
                  </em>
                </p>
                <p>
                  <strong className="text-sky-400">Tuhina:</strong>{" "}
                  <em>
                    &ldquo;So a TOMBSTONE says &lsquo;this slot is free for a future insert, but do NOT stop searching here&rsquo;. Wait—can insert() just overwrite the very first TOMBSTONE it hits?&rdquo;
                  </em>
                </p>
                <p>
                  <strong className="text-amber-300">Abhronila:</strong>{" "}
                  <em>
                    &ldquo;Careful! What if I try to insert key 18 again when Slot 2 is a TOMBSTONE and 18 is already sitting at Slot 3? If I stop at Slot 2, I&apos;ll insert a duplicate 18!&rdquo;
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    &ldquo;Brilliant catch, Abhronila! Remember the first tombstone index, keep probing until you either confirm the key isn&apos;t further down (by hitting EMPTY) or find and update the existing key in-place.&rdquo;
                  </em>
                </p>
                <p>
                  <strong className="text-indigo-300">Debangshu:</strong>{" "}
                  <em>
                    &ldquo;And if we delete hundreds of keys, won&apos;t the table fill up with tombstones and slow down searches even when few live keys remain?&rdquo;
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    &ldquo;Spot on, Debangshu! That&apos;s tombstone pollution. We monitor the effective load factor (live + tombstones) / M, and once it hits ~0.70, we rehash only live entries into a clean table—purging every tombstone at once.&rdquo;
                  </em>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE TOMBSTONE (DELETED vs EMPTY) SIMULATOR */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            {/* Header + Mode Switch */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🔬</span> Tombstone (DELETED vs EMPTY) Lookup-Chain Simulator
                </h2>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  Table size M = {TABLE_SIZE} · Hash h(k) = k % {TABLE_SIZE} · Linear probing (home + step) % {TABLE_SIZE}
                </p>
              </div>

              {/* Mode Toggle */}
              <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
                <button
                  type="button"
                  onClick={() => handleToggleMode("NAIVE_EMPTY")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    deletionMode === "NAIVE_EMPTY"
                      ? "bg-rose-600 text-white shadow-md"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  ⚠️ Naive EMPTY
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleMode("TOMBSTONE")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    deletionMode === "TOMBSTONE"
                      ? "bg-amber-500 text-slate-950 shadow-md"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  🪦 TOMBSTONE Marker
                </button>
              </div>
            </div>

            {/* Guided 3-Step Lab Bar */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  Guided Experiment: Watch How Deletion Mode Affects Slot 3
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  10 % 8 = 2 · 18 % 8 = 2 (collides → Slot 3)
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleStep1LoadCollision}
                  className="px-3.5 py-2 rounded-xl bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-600/60 text-cyan-200 text-xs font-semibold transition-all"
                >
                  1. Insert 10 &amp; 18 (Slots 2 &amp; 3)
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteKey(10)}
                  className="px-3.5 py-2 rounded-xl bg-amber-950/70 hover:bg-amber-900/80 border border-amber-500/60 text-amber-200 text-xs font-semibold transition-all"
                >
                  2. Delete Key 10 (Slot 2)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    runSearchOnSlots(
                      slots,
                      18,
                      deletionMode === "TOMBSTONE" ? "TOMBSTONE Marker" : "Naive EMPTY"
                    )
                  }
                  className="px-3.5 py-2 rounded-xl bg-emerald-950/70 hover:bg-emerald-900/80 border border-emerald-500/60 text-emerald-200 text-xs font-semibold transition-all"
                >
                  3. Search Key 18 (At Slot 3)
                </button>
              </div>
            </div>

            {/* Live Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono">
                <div className="text-slate-400">Live Keys (n)</div>
                <div className="text-lg font-bold text-cyan-300">{activeCount}</div>
              </div>
              <div className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono">
                <div className="text-slate-400">Tombstones (t)</div>
                <div className="text-lg font-bold text-amber-300">{tombstoneCount}</div>
              </div>
              <div className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono">
                <div className="text-slate-400">True Load (n / 8)</div>
                <div className="text-lg font-bold text-emerald-300">{trueLoad}</div>
              </div>
              <div className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono">
                <div className="text-slate-400">Effective (n+t)/8</div>
                <div
                  className={`text-lg font-bold ${
                    Number(effectiveLoad) >= 0.7 ? "text-rose-400" : "text-sky-300"
                  }`}
                >
                  {effectiveLoad}
                </div>
              </div>
            </div>

            {/* Hash Table Slots Grid */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                <span className="font-semibold uppercase tracking-wider">
                  Contiguous HashSlot[8] Array
                </span>
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-600 inline-block" /> EMPTY
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" /> OCCUPIED
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> TOMBSTONE
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                {slots.map((slot) => {
                  const probeInfo = probedIndexSet.get(slot.index);
                  let cardStyle = "bg-slate-950 border-slate-800 text-slate-400";
                  if (slot.state === "OCCUPIED") {
                    cardStyle = "bg-cyan-950/40 border-cyan-500/60 text-cyan-100";
                  } else if (slot.state === "TOMBSTONE") {
                    cardStyle = "bg-amber-950/40 border-amber-500/70 text-amber-200";
                  }

                  let probeRing = "";
                  if (probeInfo) {
                    if (probeInfo.outcome === "found") {
                      probeRing = "ring-2 ring-emerald-400 shadow-lg shadow-emerald-950/80";
                    } else if (probeInfo.outcome === "broken") {
                      probeRing = "ring-2 ring-rose-500 shadow-lg shadow-rose-950/80";
                    } else if (probeInfo.outcome === "bridge") {
                      probeRing = "ring-2 ring-amber-400 shadow-lg shadow-amber-950/60";
                    } else {
                      probeRing = "ring-2 ring-sky-400";
                    }
                  }

                  return (
                    <div
                      key={slot.index}
                      className={`relative rounded-xl border p-3 flex flex-col items-center justify-between min-h-[118px] transition-all duration-300 ${cardStyle} ${probeRing}`}
                    >
                      <div className="w-full flex items-center justify-between text-[10px] font-mono">
                        <span className="text-slate-400">[{slot.index}]</span>
                        {probeInfo && (
                          <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-white font-bold">
                            #{probeInfo.order}
                          </span>
                        )}
                      </div>

                      <div className="my-1 text-center">
                        {slot.state === "OCCUPIED" ? (
                          <>
                            <div className="text-xl font-extrabold text-white">{slot.key}</div>
                            <div className="text-[10px] font-mono text-cyan-300">
                              h={slot.home}
                              {slot.home !== slot.index ? " (displaced)" : " (home)"}
                            </div>
                          </>
                        ) : slot.state === "TOMBSTONE" ? (
                          <>
                            <div className="text-lg">🪦</div>
                            <div className="text-[10px] font-mono text-amber-300">
                              KEEP PROBING
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="text-sm font-mono text-slate-600">—</div>
                            {slot.wasDeleted && deletionMode === "NAIVE_EMPTY" && (
                              <div className="text-[9px] font-mono text-rose-400">
                                WIPED!
                              </div>
                            )}
                          </>
                        )}
                      </div>

                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                          slot.state === "OCCUPIED"
                            ? "bg-cyan-500/20 text-cyan-300"
                            : slot.state === "TOMBSTONE"
                            ? "bg-amber-500/20 text-amber-300"
                            : "bg-slate-900 text-slate-500"
                        }`}
                      >
                        {slot.state}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Freeform Controls */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <input
                type="number"
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                placeholder="Key (e.g. 26)"
                className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-cyan-200 focus:outline-none focus:border-cyan-400 font-mono w-32"
              />
              <button
                type="button"
                onClick={() => handleInsertKey(keyInput)}
                className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs sm:text-sm transition-all"
              >
                ➕ Insert(k)
              </button>
              <button
                type="button"
                onClick={() => {
                  const k = parseInt(keyInput, 10);
                  if (!Number.isNaN(k)) {
                    runSearchOnSlots(
                      slots,
                      k,
                      deletionMode === "TOMBSTONE" ? "TOMBSTONE Marker" : "Naive EMPTY"
                    );
                  }
                }}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs sm:text-sm transition-all"
              >
                🔍 Search(k)
              </button>
              <button
                type="button"
                onClick={() => {
                  const k = parseInt(keyInput, 10);
                  if (!Number.isNaN(k)) handleDeleteKey(k);
                }}
                className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition-all"
              >
                🗑️ Delete(k)
              </button>
              <button
                type="button"
                onClick={handleRehashPurge}
                className="px-3.5 py-2 rounded-xl bg-indigo-950 hover:bg-indigo-900 border border-indigo-600/60 text-indigo-200 font-semibold text-xs sm:text-sm transition-all"
              >
                🧹 Rehash Purge
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs sm:text-sm transition-all"
              >
                Reset
              </button>
            </div>

            {/* Banner & Probe Trail */}
            <div
              className={`rounded-xl border p-3.5 font-mono text-xs flex items-start gap-2.5 ${
                simBanner.type === "success"
                  ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-200"
                  : simBanner.type === "error"
                  ? "bg-rose-950/50 border-rose-500/60 text-rose-200"
                  : simBanner.type === "warn"
                  ? "bg-amber-950/40 border-amber-500/50 text-amber-200"
                  : "bg-slate-950 border-slate-800 text-cyan-300"
              }`}
            >
              <span className="text-sm shrink-0">
                {simBanner.type === "success"
                  ? "✅"
                  : simBanner.type === "error"
                  ? "❌"
                  : simBanner.type === "warn"
                  ? "⚠️"
                  : "ℹ️"}
              </span>
              <span>{simBanner.text}</span>
            </div>

            {probeTrace.length > 0 && (
              <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Step-by-Step Probe Trace
                </div>
                <div className="space-y-1.5 font-mono text-xs">
                  {probeTrace.map((step, i) => (
                    <div
                      key={`${step.idx}-${i}`}
                      className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border ${
                        step.outcome === "found"
                          ? "bg-emerald-950/40 border-emerald-700/50 text-emerald-300"
                          : step.outcome === "broken"
                          ? "bg-rose-950/40 border-rose-700/60 text-rose-300"
                          : step.outcome === "bridge"
                          ? "bg-amber-950/30 border-amber-700/50 text-amber-300"
                          : "bg-slate-900 border-slate-800 text-slate-300"
                      }`}
                    >
                      <span className="font-bold shrink-0">Probe {i + 1}:</span>
                      <span>{step.action}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 4: THREE-STATE MECHANICS CARDS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>⚙️</span> Core Mechanics: How Each Operation Treats the 3 States
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
                <span>1️⃣</span> Search(k): Bridge Over Tombstones
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Start at <code className="font-mono text-cyan-200">home = h(k)</code> and probe up to{" "}
                <code className="font-mono text-cyan-200">M</code> slots:
              </p>
              <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                <li>
                  <strong className="text-cyan-300">OCCUPIED:</strong> If{" "}
                  <code className="font-mono">slot.key == k</code>, return FOUND; otherwise advance.
                </li>
                <li>
                  <strong className="text-amber-300">TOMBSTONE:</strong> Treat as an occupied bridge—<strong>keep probing</strong>!
                </li>
                <li>
                  <strong className="text-slate-200">EMPTY:</strong> Stop immediately and return NOT FOUND.
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                <span>2️⃣</span> Insert(k, v): Reuse Without Duplicates
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Never stop blindly at the first tombstone! Remember{" "}
                <code className="font-mono text-emerald-200">first_tombstone</code> and keep scanning until{" "}
                <code className="font-mono text-slate-200">EMPTY</code>:
              </p>
              <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                <li>
                  If <code className="font-mono">k</code> matches a later <strong className="text-cyan-300">OCCUPIED</strong> slot, update value in-place.
                </li>
                <li>
                  Once <strong className="text-slate-200">EMPTY</strong> confirms <code className="font-mono">k</code> is absent, write into{" "}
                  <code className="font-mono">first_tombstone</code> (decrementing{" "}
                  <code className="font-mono">tombstones--</code>) or into the <code className="font-mono">EMPTY</code> slot.
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-amber-400 flex items-center gap-2">
                <span>3️⃣</span> Delete(k): Mark, Don&apos;t Wipe
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Probe using the exact same stopping rule as Search(k):
              </p>
              <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                <li>
                  Step past non-matching <strong className="text-cyan-300">OCCUPIED</strong> and existing{" "}
                  <strong className="text-amber-300">TOMBSTONE</strong> slots.
                </li>
                <li>
                  When <code className="font-mono">slot.key == k</code>, set{" "}
                  <code className="font-mono">state = SLOT_DELETED</code>,{" "}
                  <code className="font-mono">size--</code>, and{" "}
                  <code className="font-mono">tombstones++</code>.
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-400 flex items-center gap-2">
                <span>4️⃣</span> Rehash Purge: Fighting Tombstone Pollution
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Both live keys and tombstones lengthen probe chains, so monitor effective load{" "}
                <code className="font-mono text-sky-200">(size + tombstones) / M</code>:
              </p>
              <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                <li>
                  When effective load reaches <code className="font-mono">0.70</code>, allocate a fresh slot array.
                </li>
                <li>
                  Re-insert only <strong className="text-cyan-300">OCCUPIED</strong> slots; tombstones vanish (<code className="font-mono">tombstones = 0</code>).
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 5: CORNER CASES & COMPLEXITY SUMMARY */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-slate-900/80 border border-rose-500/30 rounded-2xl p-6 md:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-rose-300 flex items-center gap-2">
              <span>🛡️</span> Five Classic Tombstone Corner Cases &amp; Traps
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1">
                <div className="font-bold text-amber-300">1. Duplicate-Key Trap on Reuse</div>
                <p>
                  Stopping <code className="font-mono">insert(k)</code> at the first tombstone without scanning to{" "}
                  <code className="font-mono">EMPTY</code> creates two copies of <code className="font-mono">k</code> if it already lived further down.
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1">
                <div className="font-bold text-rose-300">2. Zero-EMPTY Infinite Loop</div>
                <p>
                  If heavy churn replaces every <code className="font-mono">EMPTY</code> slot with tombstones, an unbounded{" "}
                  <code className="font-mono">while (slot != EMPTY)</code> search loops forever! Always cap probes at{" "}
                  <code className="font-mono">step &lt; capacity</code>.
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1">
                <div className="font-bold text-cyan-300">3. Magic Sentinel Key Collision (-1 / -2)</div>
                <p>
                  Using <code className="font-mono">key == -1</code> for EMPTY and <code className="font-mono">-2</code> for DELETED breaks whenever user data contains{" "}
                  <code className="font-mono">-1</code> or <code className="font-mono">-2</code>. Prefer an explicit <code className="font-mono">SlotState</code> enum.
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1">
                <div className="font-bold text-sky-300">4. Negative C Remainder Bug</div>
                <p>
                  In C, <code className="font-mono">-10 % 8 == -2</code>. Normalize with{" "}
                  <code className="font-mono">if (r &lt; 0) r += capacity;</code> before indexing <code className="font-mono">slots[r]</code>.
                </p>
              </div>
            </div>
          </div>

          {/* Complexity Comparison Table */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 overflow-x-auto space-y-4">
            <h2 className="text-xl font-bold text-cyan-300 flex items-center gap-2">
              <span>📊</span> Deletion Strategy Comparison &amp; Complexity Summary
            </h2>
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-mono">
              <thead>
                <tr className="border-b border-slate-800 text-sky-300">
                  <th className="py-2.5 pr-4">Strategy</th>
                  <th className="py-2.5 pr-4">Avg Search / Delete</th>
                  <th className="py-2.5 pr-4">Worst Case</th>
                  <th className="py-2.5 pr-4">Chain Preserved?</th>
                  <th className="py-2.5">Works With</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-slate-300">
                <tr>
                  <td className="py-2.5 pr-4 text-rose-300 font-bold">Naive EMPTY</td>
                  <td className="py-2.5 pr-4">Broken!</td>
                  <td className="py-2.5 pr-4">False Negatives</td>
                  <td className="py-2.5 pr-4 text-rose-400">No</td>
                  <td className="py-2.5">None (Buggy)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-amber-300 font-bold">Tombstone (DELETED)</td>
                  <td className="py-2.5 pr-4">O(1) for α_eff &lt; 0.7</td>
                  <td className="py-2.5 pr-4">O(M)</td>
                  <td className="py-2.5 pr-4 text-emerald-400">Yes</td>
                  <td className="py-2.5">Linear, Quadratic, Double Hashing</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-cyan-300 font-bold">Backward-Shift</td>
                  <td className="py-2.5 pr-4">O(1) (no tombstones)</td>
                  <td className="py-2.5 pr-4">O(M)</td>
                  <td className="py-2.5 pr-4 text-emerald-400">Yes</td>
                  <td className="py-2.5">Linear Probing only</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-indigo-300 font-bold">Separate Chaining</td>
                  <td className="py-2.5 pr-4">O(1 + α)</td>
                  <td className="py-2.5 pr-4">O(N)</td>
                  <td className="py-2.5 pr-4 text-emerald-400">Yes (Unlink node)</td>
                  <td className="py-2.5">Bucket Linked Lists</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 6: CODE DEMO */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <span>🛠️</span> Runnable C Implementation: Tombstones, Reuse &amp; Rehash Purge
          </h2>
          <EditableCCodeBlock
            code={demoCode}
            initialCode={demoCode}
            title="TombstoneDeletionPatternPreserDemo.c"
          />
        </section>

        {/* SECTION 7: FAQS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate
            title="Tombstone Deletion Pattern — Mastery Check (25 Questions)"
            subtitle="Test your grasp of EMPTY vs DELETED, duplicate-safe reuse, tombstone pollution, and C safety"
            questions={questions}
          />
        </section>

        {/* SECTION 8: PRINTABLE NOTE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic 4 Note: Tombstone Deletion Pattern"
          />
        </section>

        {/* SECTION 9: MENTOR CARD */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <Teacher
            topicName="Tombstone Deletion Pattern"
            note="Never guess whether a slot is empty or deleted—make the three states (EMPTY, OCCUPIED, DELETED) explicit in your struct, guard every probe loop by capacity, and purge tombstones whenever (size + tombstones) / capacity crosses 0.70."
          />
        </section>
      </div>
    </>
  );
}
