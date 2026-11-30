import React, { useEffect, useMemo, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic1_files/topic1_questions";
import noteText from "./topic1_files/topic1_note.txt?raw";
import demoCode from "./topic1_files/separate_chaining_demo.c?raw";

const BUCKET_COUNT = 7;

const computeBucketIndex = (key) => {
  const mod = key % BUCKET_COUNT;
  return mod < 0 ? mod + BUCKET_COUNT : mod;
};

const createInitialBuckets = () => {
  const initial = Array.from({ length: BUCKET_COUNT }, () => []);
  initial[3] = [
    { key: 10, value: 100, addr: "0x7a10" },
    { key: 17, value: 200, addr: "0x7a30" },
  ];
  initial[0] = [{ key: 7, value: 70, addr: "0x7a50" }];
  initial[5] = [{ key: 5, value: 50, addr: "0x7a70" }];
  return initial;
};

export default function Topic1() {
  const sectionRefs = useRef([]);

  // Interactive Separate Chaining Bucket Visualizer (M = 7)
  const [buckets, setBuckets] = useState(createInitialBuckets);
  const [keyInput, setKeyInput] = useState("24");
  const [valueInput, setValueInput] = useState("240");
  const [insertMode, setInsertMode] = useState("append"); // "append" | "prepend"
  const [nextHexOffset, setNextHexOffset] = useState(0x7a90);
  const [activeBucket, setActiveBucket] = useState(3);
  const [highlightedKey, setHighlightedKey] = useState(17);
  const [highlightKind, setHighlightKind] = useState("info"); // "insert" | "hit" | "miss" | "delete" | "info"
  const [statusLog, setStatusLog] = useState(
    "Table initialized with M = 7 buckets via calloc(7, sizeof(Node *)). Keys 10 and 17 collide in Bucket[3]."
  );

  // Interactive Defensive Traps Tabs
  const [activeTrap, setActiveTrap] = useState("use_after_free");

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

  // Derived metrics for live inspection
  const stats = useMemo(() => {
    const lengths = buckets.map((chain) => chain.length);
    const totalItems = lengths.reduce((sum, len) => sum + len, 0);
    const maxChain = Math.max(...lengths, 0);
    const loadFactor = totalItems / BUCKET_COUNT;
    const emptyBuckets = lengths.filter((len) => len === 0).length;
    const heapBytes = BUCKET_COUNT * 8 + totalItems * 16; // 64-bit model: 8B ptr + 16B Node
    return {
      lengths,
      totalItems,
      maxChain,
      loadFactor,
      emptyBuckets,
      heapBytes,
    };
  }, [buckets]);

  const parsedPreviewKey = parseInt(keyInput, 10);
  const previewBucket = !Number.isNaN(parsedPreviewKey)
    ? computeBucketIndex(parsedPreviewKey)
    : null;

  const allocHexAddr = () => {
    const addr = `0x${nextHexOffset.toString(16)}`;
    setNextHexOffset((prev) => prev + 0x20);
    return addr;
  };

  const handleInsertKey = () => {
    const key = parseInt(keyInput, 10);
    if (Number.isNaN(key)) {
      setHighlightKind("miss");
      setStatusLog("Enter a valid integer key before inserting.");
      return;
    }

    const val =
      valueInput.trim() !== "" && !Number.isNaN(parseInt(valueInput, 10))
        ? parseInt(valueInput, 10)
        : key * 10;

    const idx = computeBucketIndex(key);
    const targetChain = buckets[idx];
    const existingIdx = targetChain.findIndex((node) => node.key === key);

    if (existingIdx !== -1) {
      const updated = buckets.map((chain, bIdx) =>
        bIdx === idx
          ? chain.map((node) =>
              node.key === key ? { ...node, value: val } : node
            )
          : chain
      );
      setBuckets(updated);
      setActiveBucket(idx);
      setHighlightedKey(key);
      setHighlightKind("insert");
      setStatusLog(
        `h(${key}) = ${idx}. Key ${key} already existed at node[${existingIdx}] in Bucket[${idx}] — updated value to ${val} in-place (no duplicate node).`
      );
      return;
    }

    const addr = allocHexAddr();
    const newNode = { key, value: val, addr };
    const hadCollision = targetChain.length > 0;

    const updated = buckets.map((chain, bIdx) => {
      if (bIdx !== idx) return chain;
      return insertMode === "append" ? [...chain, newNode] : [newNode, ...chain];
    });

    setBuckets(updated);
    setActiveBucket(idx);
    setHighlightedKey(key);
    setHighlightKind("insert");

    if (hadCollision) {
      setStatusLog(
        `COLLISION at Bucket[${idx}] (h(${key}) = ${idx}): malloc(16B) at ${addr}. ${
          insertMode === "append"
            ? `Appended [${key}:${val}] to tail`
            : `Prepended [${key}:${val}] as new head (O(1) C idiom)`
        }. Chain length is now ${targetChain.length + 1}.`
      );
    } else {
      setStatusLog(
        `INSERT into empty Bucket[${idx}] (h(${key}) = ${idx}): malloc(16B) at ${addr}, buckets[${idx}] now points to [${key}:${val}].`
      );
    }
  };

  const handleSearchKey = () => {
    const key = parseInt(keyInput, 10);
    if (Number.isNaN(key)) {
      setHighlightKind("miss");
      setStatusLog("Enter a valid integer key to search.");
      return;
    }

    const idx = computeBucketIndex(key);
    const chain = buckets[idx];
    const pos = chain.findIndex((node) => node.key === key);

    setActiveBucket(idx);

    if (pos !== -1) {
      const found = chain[pos];
      setHighlightedKey(key);
      setHighlightKind("hit");
      setStatusLog(
        `SEARCH HIT in Bucket[${idx}] after ${pos + 1} pointer hop(s): Key ${found.key} -> Value ${found.value} at heap address ${found.addr}.`
      );
    } else {
      setHighlightedKey(null);
      setHighlightKind("miss");
      setStatusLog(
        `SEARCH MISS in Bucket[${idx}]: Traversed ${chain.length} node(s) until NULL sentinel. Key ${key} is not in the table.`
      );
    }
  };

  const handleDeleteKey = () => {
    const key = parseInt(keyInput, 10);
    if (Number.isNaN(key)) {
      setHighlightKind("miss");
      setStatusLog("Enter a valid integer key to delete.");
      return;
    }

    const idx = computeBucketIndex(key);
    const chain = buckets[idx];
    const pos = chain.findIndex((node) => node.key === key);

    setActiveBucket(idx);

    if (pos === -1) {
      setHighlightedKey(null);
      setHighlightKind("miss");
      setStatusLog(
        `DELETE MISS: Key ${key} was not found in Bucket[${idx}] (checked ${chain.length} node(s)). No memory freed.`
      );
      return;
    }

    const removedNode = chain[pos];
    const updated = buckets.map((c, bIdx) =>
      bIdx === idx ? c.filter((node) => node.key !== key) : c
    );
    setBuckets(updated);
    setHighlightedKey(null);
    setHighlightKind("delete");

    const relinkDetail =
      pos === 0
        ? `Updated buckets[${idx}] = ${
            chain.length > 1 ? chain[1].addr : "NULL"
          } (head bypass)`
        : `Updated prev->next = ${
            pos + 1 < chain.length ? chain[pos + 1].addr : "NULL"
          } (mid/tail bypass)`;

    setStatusLog(
      `DELETE & free(${removedNode.addr}): Removed [${removedNode.key}:${removedNode.value}] from Bucket[${idx}]. ${relinkDetail}. No tombstone needed!`
    );
  };

  const handleCollisionPreset = () => {
    const presetKeys = [10, 17, 24, 31];
    let offset = 0x7b00;
    const chain = presetKeys.map((k) => {
      const node = { key: k, value: k * 10, addr: `0x${offset.toString(16)}` };
      offset += 0x20;
      return node;
    });

    const nextBuckets = Array.from({ length: BUCKET_COUNT }, () => []);
    nextBuckets[3] = insertMode === "append" ? chain : [...chain].reverse();
    nextBuckets[0] = [{ key: 14, value: 140, addr: `0x${offset.toString(16)}` }];
    nextBuckets[5] = [{ key: 19, value: 190, addr: `0x${(offset + 0x20).toString(16)}` }];

    setBuckets(nextBuckets);
    setNextHexOffset(offset + 0x40);
    setActiveBucket(3);
    setHighlightedKey(31);
    setHighlightKind("insert");
    setStatusLog(
      "Loaded collision chain in Bucket[3]: keys 10, 17, 24, 31 all satisfy key % 7 == 3 (chain length = 4)."
    );
  };

  const handleNegativeKeyDemo = () => {
    setKeyInput("-4");
    setValueInput("999");
    const idx = computeBucketIndex(-4);
    const addr = allocHexAddr();
    const existing = buckets[idx].some((n) => n.key === -4);

    if (!existing) {
      const newNode = { key: -4, value: 999, addr };
      setBuckets((prev) =>
        prev.map((chain, bIdx) =>
          bIdx === idx
            ? insertMode === "append"
              ? [...chain, newNode]
              : [newNode, ...chain]
            : chain
        )
      );
    }
    setActiveBucket(idx);
    setHighlightedKey(-4);
    setHighlightKind("insert");
    setStatusLog(
      "Negative-safe hash: (-4) % 7 = -4 in C, normalized via (-4 + 7) = 3. Safely routed key -4 to Bucket[3] without negative index crash!"
    );
  };

  const handleDestroyAll = () => {
    const totalFreed = stats.totalItems;
    setBuckets(Array.from({ length: BUCKET_COUNT }, () => []));
    setActiveBucket(null);
    setHighlightedKey(null);
    setHighlightKind("delete");
    setStatusLog(
      `ht_destroy(&table): Freed ${totalFreed} linked-list node(s) across 7 buckets, reset all buckets[i] = NULL.`
    );
  };

  const handleReset = () => {
    setBuckets(createInitialBuckets());
    setKeyInput("24");
    setValueInput("240");
    setNextHexOffset(0x7a90);
    setActiveBucket(3);
    setHighlightedKey(17);
    setHighlightKind("info");
    setStatusLog(
      "Reset to starter table (M = 7, n = 4). Try inserting 24 or 31 to watch Bucket[3] grow."
    );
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
        <header
          ref={addRef}
          className="reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg">
            <span>🔗</span>
            <span>DSA Segment 2 · Module 002_003 · Topic 1</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Separate Chaining Mechanics: Dynamic bucket array, linked list collision chaining, and memory cleanup
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            When two keys hash to the same index, Separate Chaining hangs a dynamic singly linked list off each bucket pointer—allowing unlimited collisions without full-table overflow, tombstone clutter, or wasted stack arrays.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">
              Course Code: DSA-C-201
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">
              Center: Coder &amp; AccoTax (Barrackpore Lab)
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">
              Mentor: Sukanta Hui
            </span>
          </div>
        </header>

        {/* SECTION 2: TEACHER'S DESK — ANALOGY & CLASSROOM DIALOGUE */}
        <section
          ref={addRef}
          className="reveal-section max-w-5xl mx-auto mb-12 space-y-6"
        >
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                👨‍🏫
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher&apos;s Desk: Analogy &amp; Classroom Lab Dialogue
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Plain-English Intuition &amp; Barrackpore Lab Debugging Session
                </p>
              </div>
            </div>

            <div className="space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base">
              {/* Plain-English Analogy */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3">
                <h3 className="text-amber-400 font-bold flex items-center gap-2 text-base">
                  <span>📬</span> Plain-English Analogy: The 7-Slot Post Office Rack with Hanging Clipboards
                </h3>
                <p>
                  Picture a post office sorting rack with{" "}
                  <strong className="text-cyan-300">7 numbered hooks (Buckets 0 to 6)</strong>. Each
                  hook does not hold a single letter directly—instead, it holds a{" "}
                  <strong className="text-emerald-300">clip</strong> (a{" "}
                  <code className="font-mono text-cyan-300">Node *</code> pointer) that starts empty
                  (<code className="font-mono text-rose-300">NULL</code>).
                </p>
                <p>
                  Suppose letters <code className="font-mono text-amber-300">10</code>,{" "}
                  <code className="font-mono text-amber-300">17</code>, and{" "}
                  <code className="font-mono text-amber-300">24</code> all belong on Hook{" "}
                  <strong className="text-cyan-300">3</strong> because{" "}
                  <code className="font-mono text-slate-200">key % 7 == 3</code>. Instead of
                  shoving letter 17 into Hook 4 (which would steal someone else&apos;s slot), we{" "}
                  <strong className="text-sky-300">chain</strong> letter 17 and letter 24 onto a
                  vertical string hanging right beneath Hook 3. Every hook can grow its own
                  private chain independently—and removing a letter just unclips one link without
                  disturbing any other hook!
                </p>
              </div>

              {/* Classroom Dialogue */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3">
                <h3 className="text-sky-400 font-bold flex items-center gap-2 text-base">
                  <span>💬</span> Barrackpore Lab Classroom Discussion
                </h3>
                <div className="space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1">
                  <p>
                    <strong className="text-emerald-400">Swadeep:</strong>{" "}
                    <em>
                      &quot;Sir, my program crashes with SIGSEGV on the very first search! I wrote{" "}
                      <code className="font-mono text-rose-300">
                        ht-&gt;buckets = malloc(M * sizeof(Node *));
                      </code>{" "}
                      and checked <code className="font-mono">while (curr != NULL)</code>.&quot;
                    </em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                    <em>
                      &quot;Aha! <code className="font-mono text-rose-300">malloc()</code> hands
                      you raw heap bytes full of leftover garbage. Those empty buckets do NOT
                      contain <code className="font-mono">NULL</code>—they hold random non-zero
                      addresses, so <code className="font-mono">curr != NULL</code> passes and
                      dereferences garbage! Always allocate the bucket array with{" "}
                      <code className="font-mono text-emerald-300">
                        calloc(M, sizeof(*ht-&gt;buckets))
                      </code>{" "}
                      so every bucket starts cleanly at <code className="font-mono">0x0</code>.&quot;
                    </em>
                  </p>
                  <p>
                    <strong className="text-amber-400">Tuhina:</strong>{" "}
                    <em>
                      &quot;Sir, I fixed <code className="font-mono">calloc</code>, yet inserting a
                      second key into Bucket[3] made <code className="font-mono">ht_search()</code>{" "}
                      spin forever! Look at my two lines:{" "}
                      <code className="font-mono text-rose-300">
                        ht-&gt;buckets[idx] = node; node-&gt;next = ht-&gt;buckets[idx];
                      </code>&quot;
                    </em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                    <em>
                      &quot;Classic pointer-order trap, Tuhina! By overwriting{" "}
                      <code className="font-mono">buckets[idx]</code> first,{" "}
                      <code className="font-mono">node-&gt;next</code> ended up pointing to{" "}
                      <code className="font-mono">node</code> itself—an infinite self-loop while
                      leaking the old chain! Always link{" "}
                      <code className="font-mono text-emerald-300">
                        node-&gt;next = ht-&gt;buckets[idx]
                      </code>{" "}
                      BEFORE updating <code className="font-mono">ht-&gt;buckets[idx] = node</code>.&quot;
                    </em>
                  </p>
                  <p>
                    <strong className="text-sky-400">Abhronila:</strong>{" "}
                    <em>
                      &quot;What about negative keys like <code className="font-mono">-4</code>? In
                      C, <code className="font-mono">-4 % 7</code> equals{" "}
                      <code className="font-mono text-rose-300">-4</code>, which reads{" "}
                      <code className="font-mono">buckets[-4]</code> before the array!&quot;
                    </em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                    <em>
                      &quot;Spot on, Abhronila! Always normalize with{" "}
                      <code className="font-mono text-emerald-300">
                        if (idx &lt; 0) idx += capacity;
                      </code>{" "}
                      so <code className="font-mono">-4</code> lands safely in Bucket[3]. And
                      Debangshu, how do we tear down the table without leaks?&quot;
                    </em>
                  </p>
                  <p>
                    <strong className="text-indigo-300">Debangshu:</strong>{" "}
                    <em>
                      &quot;Bottom-up! Walk each bucket, cache{" "}
                      <code className="font-mono text-emerald-300">Node *next = curr-&gt;next</code>{" "}
                      before <code className="font-mono">free(curr)</code> so we avoid
                      Use-After-Free, then <code className="font-mono">free(ht-&gt;buckets)</code>,
                      then <code className="font-mono">free(ht)</code>, and pass{" "}
                      <code className="font-mono">HashTable **</code> so we set the caller&apos;s
                      pointer to <code className="font-mono">NULL</code>.&quot;
                    </em>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE SEPARATE CHAINING BUCKET VISUALIZER (M = 7) */}
        <section
          ref={addRef}
          className="reveal-section max-w-5xl mx-auto mb-12 space-y-6"
        >
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            {/* Visualizer Header + Metrics */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🔬</span> Separate Chaining Bucket Visualizer (M = 7 Buckets)
                </h2>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  Hash Function: h(key) = ((key % 7) + 7) % 7 · Live Collision Chaining &amp; Chain-Length Inspector
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400">
                  Items (n): <strong className="text-white">{stats.totalItems}</strong>
                </div>
                <div
                  className={`px-3 py-1.5 rounded-lg bg-slate-950 border text-xs font-mono ${
                    stats.loadFactor > 1.0
                      ? "border-amber-500/60 text-amber-300"
                      : stats.loadFactor > 0.75
                      ? "border-sky-500/60 text-sky-300"
                      : "border-emerald-500/50 text-emerald-300"
                  }`}
                >
                  Load Factor α = n/7:{" "}
                  <strong className="text-white">{stats.loadFactor.toFixed(2)}</strong>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400">
                  Max Chain: <strong className="text-white">{stats.maxChain}</strong>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400">
                  Heap (64-bit): <strong className="text-white">{stats.heapBytes}B</strong>
                </div>
              </div>
            </div>

            {/* Interactive Controls */}
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <label
                    htmlFor="sc-key-input"
                    className="text-xs font-mono text-slate-400"
                  >
                    Key:
                  </label>
                  <input
                    id="sc-key-input"
                    type="number"
                    value={keyInput}
                    onChange={(e) => setKeyInput(e.target.value)}
                    placeholder="e.g. 24"
                    className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-cyan-300 focus:outline-none focus:border-cyan-400 font-mono w-24"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <label
                    htmlFor="sc-val-input"
                    className="text-xs font-mono text-slate-400"
                  >
                    Value:
                  </label>
                  <input
                    id="sc-val-input"
                    type="number"
                    value={valueInput}
                    onChange={(e) => setValueInput(e.target.value)}
                    placeholder="auto"
                    className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-sky-300 focus:outline-none focus:border-sky-400 font-mono w-24"
                  />
                </div>

                {previewBucket !== null && (
                  <div className="px-2.5 py-1 rounded-lg bg-cyan-950/60 border border-cyan-800/60 text-xs font-mono text-cyan-300">
                    h({parsedPreviewKey}) → Bucket[{previewBucket}]
                  </div>
                )}

                <div className="ml-auto flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg p-1 text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => setInsertMode("append")}
                    className={`px-2.5 py-1 rounded-md transition-all ${
                      insertMode === "append"
                        ? "bg-cyan-500 text-slate-950 font-bold"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Append Tail
                  </button>
                  <button
                    type="button"
                    onClick={() => setInsertMode("prepend")}
                    className={`px-2.5 py-1 rounded-md transition-all ${
                      insertMode === "prepend"
                        ? "bg-emerald-500 text-slate-950 font-bold"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Prepend Head O(1)
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleInsertKey}
                  className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5"
                >
                  <span>➕</span> Insert / Update Key
                </button>
                <button
                  type="button"
                  onClick={handleSearchKey}
                  className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-md shadow-sky-950 flex items-center gap-1.5"
                >
                  <span>🔍</span> Search Key
                </button>
                <button
                  type="button"
                  onClick={handleDeleteKey}
                  className="px-4 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-200 border border-rose-700/70 font-semibold text-xs sm:text-sm transition-all flex items-center gap-1.5"
                >
                  <span>🗑️</span> Delete &amp; free()
                </button>

                <span className="h-5 w-px bg-slate-800 mx-1 hidden sm:inline-block" />

                <button
                  type="button"
                  onClick={handleCollisionPreset}
                  className="px-3 py-2 rounded-xl bg-amber-950/70 hover:bg-amber-900/70 text-amber-300 border border-amber-700/50 text-xs font-mono transition-all"
                >
                  ⚡ Collide Bucket[3] (10,17,24,31)
                </button>
                <button
                  type="button"
                  onClick={handleNegativeKeyDemo}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 text-xs font-mono transition-all"
                >
                  ➖ Test Negative Key (-4)
                </button>
                <button
                  type="button"
                  onClick={handleDestroyAll}
                  className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-rose-400 border border-slate-800 text-xs font-mono transition-all"
                >
                  🧹 ht_destroy()
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 text-xs font-mono transition-all"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* 7-Bucket Array & Linked List Chains */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 uppercase tracking-wider px-1">
                <span>Dynamic Bucket Array: Node *buckets[0..6]</span>
                <span>Linked List Collision Chains (Heap Nodes)</span>
              </div>

              <div className="space-y-2">
                {buckets.map((chain, bIdx) => {
                  const isBucketActive = activeBucket === bIdx;
                  const len = chain.length;
                  const chainBadgeClass =
                    len === 0
                      ? "bg-slate-900 border-slate-800 text-slate-500"
                      : len === 1
                      ? "bg-emerald-950/70 border-emerald-700/50 text-emerald-300"
                      : len === 2
                      ? "bg-sky-950/70 border-sky-700/50 text-sky-300"
                      : "bg-amber-950/80 border-amber-600/60 text-amber-300";

                  return (
                    <div
                      key={bIdx}
                      className={`flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-xl border transition-all duration-200 ${
                        isBucketActive
                          ? "bg-slate-950 border-cyan-500/70 shadow-lg shadow-cyan-950/40"
                          : "bg-slate-950/70 border-slate-800/80 hover:border-slate-700"
                      }`}
                    >
                      {/* Bucket Header Slot */}
                      <div className="flex items-center justify-between sm:justify-start gap-2.5 min-w-[205px] shrink-0">
                        <div
                          className={`px-3 py-2 rounded-lg border font-mono text-xs flex items-center gap-2 ${
                            isBucketActive
                              ? "bg-cyan-950/80 border-cyan-400 text-cyan-200"
                              : "bg-slate-900 border-slate-800 text-slate-300"
                          }`}
                        >
                          <span className="font-bold">buckets[{bIdx}]</span>
                          <span className="text-[10px] text-slate-400">
                            {chain.length > 0 ? chain[0].addr : "0x0"}
                          </span>
                        </div>
                        <span
                          className={`px-2 py-1 rounded-md border font-mono text-[11px] font-semibold ${chainBadgeClass}`}
                        >
                          len={len}
                        </span>
                      </div>

                      {/* Chain Arrow + Nodes */}
                      <div className="flex flex-wrap items-center gap-2 flex-1">
                        <span className="text-cyan-500 font-bold select-none">→</span>

                        {chain.map((node, nIdx) => {
                          const isNodeMatch =
                            isBucketActive && highlightedKey === node.key;
                          const matchRing =
                            isNodeMatch && highlightKind === "hit"
                              ? "border-emerald-400 bg-emerald-950/60 ring-2 ring-emerald-400/50 scale-[1.03]"
                              : isNodeMatch && highlightKind === "insert"
                              ? "border-cyan-400 bg-cyan-950/70 ring-2 ring-cyan-400/50 scale-[1.03]"
                              : "border-slate-700 bg-slate-900 hover:border-slate-600";

                          return (
                            <React.Fragment key={`${bIdx}-${node.key}`}>
                              <div
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all duration-200 ${matchRing}`}
                              >
                                <div className="flex flex-col font-mono leading-tight">
                                  <span className="text-[9px] text-slate-400">
                                    {node.addr} · node[{nIdx}]
                                  </span>
                                  <span className="text-xs sm:text-sm font-bold text-white">
                                    key:{" "}
                                    <span className="text-cyan-300">{node.key}</span>
                                    <span className="text-slate-500 mx-1">|</span>
                                    val:{" "}
                                    <span className="text-emerald-300">
                                      {node.value}
                                    </span>
                                  </span>
                                </div>
                                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-sky-300">
                                  next:{" "}
                                  {nIdx + 1 < chain.length
                                    ? chain[nIdx + 1].addr
                                    : "NULL"}
                                </span>
                              </div>
                              <span className="text-cyan-500/80 font-bold select-none">
                                →
                              </span>
                            </React.Fragment>
                          );
                        })}

                        <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-rose-400 font-semibold">
                          NULL
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Chain Length Distribution Bar Inspector */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="text-slate-300 font-semibold">
                  📊 Bucket Chain-Length Inspector (Distribution Balance)
                </span>
                <span className="text-slate-400">
                  Empty Buckets: <strong className="text-white">{stats.emptyBuckets}/7</strong> ·
                  Target α ≤ 0.75 before rehashing
                </span>
              </div>
              <div className="grid grid-cols-7 gap-2 pt-1">
                {stats.lengths.map((len, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-center gap-1 bg-slate-900/90 border border-slate-800 rounded-lg p-2"
                  >
                    <div className="w-full h-14 flex items-end justify-center">
                      <div
                        className={`w-full max-w-[28px] rounded-t transition-all duration-300 ${
                          len === 0
                            ? "bg-slate-800 h-1"
                            : len === 1
                            ? "bg-emerald-500/80"
                            : len === 2
                            ? "bg-sky-500/80"
                            : "bg-amber-500/90"
                        }`}
                        style={{
                          height:
                            len === 0
                              ? "4px"
                              : `${Math.min(100, Math.round((len / Math.max(stats.maxChain, 4)) * 100))}%`,
                        }}
                      />
                    </div>
                    <span className="text-[11px] font-mono text-slate-300 font-bold">
                      [{idx}]: {len}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Real-time Operation Log */}
            <div
              className={`border rounded-xl p-3.5 font-mono text-xs flex items-center gap-2.5 ${
                highlightKind === "miss"
                  ? "bg-rose-950/30 border-rose-800/60 text-rose-300"
                  : highlightKind === "delete"
                  ? "bg-amber-950/30 border-amber-800/60 text-amber-300"
                  : "bg-slate-950 border-slate-800 text-cyan-300"
              }`}
            >
              <span className="text-base">💻</span>
              <span className="leading-relaxed">{statusLog}</span>
            </div>
          </div>
        </section>

        {/* SECTION 4: MECHANICS CARDS & STRUCT LAYOUT */}
        <section
          ref={addRef}
          className="reveal-section max-w-5xl mx-auto mb-12 space-y-6"
        >
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>⚙️</span> Under the Hood: C Memory Architecture &amp; Pointer Mechanics
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1 */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
                <span>1️⃣</span> Dynamic Bucket Array &amp; Struct Padding
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                <code className="font-mono text-cyan-300">HashTable</code> stores a heap pointer{" "}
                <code className="font-mono text-cyan-300">Node **buckets</code> allocated via{" "}
                <code className="font-mono text-emerald-300">
                  calloc(M, sizeof(*ht-&gt;buckets))
                </code>
                . Every slot holds an 8-byte pointer (64-bit) initialized to{" "}
                <code className="font-mono text-rose-300">NULL</code>, so empty buckets cost only 1
                pointer instead of a full struct.
              </p>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 space-y-1">
                <div className="text-emerald-400 font-bold">
                  {"struct Node { int key; int value; struct Node *next; };"}
                </div>
                <div>Offset 0..3 (4B): key | Offset 4..7 (4B): value</div>
                <div>Offset 8..15 (8B): next → Total 16B on 64-bit (0B padding!)</div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-400 flex items-center gap-2">
                <span>2️⃣</span> Collision Chaining &amp; Duplicate Guard
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Before allocating a new node, <code className="font-mono">ht_insert()</code> walks{" "}
                <code className="font-mono">buckets[idx]</code> to check whether{" "}
                <code className="font-mono">key</code> already exists. If found, it updates{" "}
                <code className="font-mono">curr-&gt;value</code> in-place. Otherwise it allocates{" "}
                <code className="font-mono text-emerald-300">malloc(sizeof(*new_node))</code> and
                prepends at head in <code className="font-mono">O(1)</code> pointer steps.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>
                  Line 1: <code className="font-mono text-cyan-300">new_node-&gt;next = ht-&gt;buckets[idx];</code>
                </li>
                <li>
                  Line 2: <code className="font-mono text-cyan-300">ht-&gt;buckets[idx] = new_node;</code>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                <span>3️⃣</span> Tombstone-Free Deletion &amp; Unlinking
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Unlike Open Addressing (which relies on Tombstone markers to avoid breaking linear
                probe chains), Separate Chaining unlinks and frees the target node immediately
                because each bucket&apos;s chain is self-contained.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>
                  Head node (<code className="font-mono">prev == NULL</code>):{" "}
                  <code className="font-mono text-emerald-300">ht-&gt;buckets[idx] = curr-&gt;next</code>
                </li>
                <li>
                  Middle or tail (<code className="font-mono">prev != NULL</code>):{" "}
                  <code className="font-mono text-emerald-300">prev-&gt;next = curr-&gt;next</code>
                </li>
                <li>
                  Reclaim memory immediately via <code className="font-mono">free(curr)</code> and decrement{" "}
                  <code className="font-mono">ht-&gt;count</code>.
                </li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-amber-400 flex items-center gap-2">
                <span>4️⃣</span> Deterministic Bottom-Up Cleanup
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                C has no garbage collector. Calling <code className="font-mono">free(ht)</code>{" "}
                alone leaks the bucket array and every chained <code className="font-mono">Node</code>
                . Always destroy from the innermost heap allocations outward, passing{" "}
                <code className="font-mono text-amber-300">HashTable **ht_ref</code> so the caller&apos;s
                pointer is set to <code className="font-mono">NULL</code>.
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>Step 1: Free every node in every bucket (saving <code className="font-mono">curr-&gt;next</code> first).</li>
                <li>Step 2: <code className="font-mono">free(ht-&gt;buckets)</code>, then <code className="font-mono">free(ht)</code>.</li>
                <li>Step 3: <code className="font-mono">*ht_ref = NULL</code> to block Use-After-Free.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 5: CORNER CASES & DEFENSIVE C TRAPS */}
        <section
          ref={addRef}
          className="reveal-section max-w-5xl mx-auto mb-12 space-y-5"
        >
          <div className="border-b border-slate-800 pb-3">
            <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
              <span>⚠️</span> Corner Cases &amp; 5 Classic Separate Chaining Bugs in C
            </h2>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Inspect the exact code patterns that trigger SIGSEGV, infinite loops, and Valgrind leaks
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: "use_after_free", label: "1. Use-After-Free in Destroy" },
              { id: "self_loop", label: "2. Swapped Head Insert" },
              { id: "negative_mod", label: "3. Negative Key Modulo" },
              { id: "malloc_buckets", label: "4. Uninitialized Buckets" },
              { id: "partial_oom", label: "5. Partial OOM Leak" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTrap(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all ${
                  activeTrap === tab.id
                    ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-950"
                    : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4">
            {activeTrap === "use_after_free" && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-rose-400">
                  Trap 1: Reading <code className="font-mono">curr-&gt;next</code> After{" "}
                  <code className="font-mono">free(curr)</code>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                  <div className="p-3.5 bg-slate-950 rounded-xl border border-rose-900/50 space-y-1">
                    <span className="text-rose-400 font-bold">// BUGGY: Use-After-Free</span>
                    <p className="text-slate-400">while (curr != NULL) &#123;</p>
                    <p className="pl-4 text-rose-400">free(curr);</p>
                    <p className="pl-4 text-rose-400">curr = curr-&gt;next; // Reads freed memory!</p>
                    <p className="text-slate-400">&#125;</p>
                  </div>
                  <div className="p-3.5 bg-slate-950 rounded-xl border border-emerald-900/50 space-y-1">
                    <span className="text-emerald-400 font-bold">// SAFE FIX: Cache Next Pointer First</span>
                    <p className="text-slate-400">while (curr != NULL) &#123;</p>
                    <p className="pl-4 text-emerald-400">Node *next = curr-&gt;next;</p>
                    <p className="pl-4 text-emerald-400">free(curr);</p>
                    <p className="pl-4 text-emerald-400">curr = next;</p>
                    <p className="text-slate-400">&#125;</p>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Once <code className="font-mono text-rose-300">free(curr)</code> runs, the heap
                  allocator may immediately overwrite the chunk&apos;s first bytes with free-list
                  metadata. Caching <code className="font-mono text-emerald-300">curr-&gt;next</code>{" "}
                  before freeing guarantees deterministic traversal.
                </p>
              </div>
            )}

            {activeTrap === "self_loop" && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-rose-400">
                  Trap 2: Reversed Pointer Assignment During Head Insertion
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                  <div className="p-3.5 bg-slate-950 rounded-xl border border-rose-900/50 space-y-1">
                    <span className="text-rose-400 font-bold">// BUGGY: Self-Loop &amp; Chain Leak</span>
                    <p className="text-rose-400">ht-&gt;buckets[idx] = new_node;</p>
                    <p className="text-rose-400">new_node-&gt;next = ht-&gt;buckets[idx];</p>
                    <p className="text-slate-500">// new_node-&gt;next == new_node forever!</p>
                  </div>
                  <div className="p-3.5 bg-slate-950 rounded-xl border border-emerald-900/50 space-y-1">
                    <span className="text-emerald-400 font-bold">// SAFE FIX: Link Before Reassigning Head</span>
                    <p className="text-emerald-400">new_node-&gt;next = ht-&gt;buckets[idx];</p>
                    <p className="text-emerald-400">ht-&gt;buckets[idx] = new_node;</p>
                    <p className="text-slate-500">// Old chain safely preserved downstream</p>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Overwriting <code className="font-mono">buckets[idx]</code> first drops the only
                  pointer to the existing chain (memory leak) and wires{" "}
                  <code className="font-mono">new_node</code> to itself (infinite loop on search).
                </p>
              </div>
            )}

            {activeTrap === "negative_mod" && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-rose-400">
                  Trap 3: Negative Array Index from Signed <code className="font-mono">key % M</code>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                  <div className="p-3.5 bg-slate-950 rounded-xl border border-rose-900/50 space-y-1">
                    <span className="text-rose-400 font-bold">// BUGGY: Out-of-Bounds Negative Index</span>
                    <p className="text-rose-400">int idx = key % capacity;</p>
                    <p className="text-slate-500">// For key = -4, idx == -4 -&gt; buckets[-4]!</p>
                  </div>
                  <div className="p-3.5 bg-slate-950 rounded-xl border border-emerald-900/50 space-y-1">
                    <span className="text-emerald-400 font-bold">// SAFE FIX: Normalize Remainder</span>
                    <p className="text-emerald-400">int idx = key % capacity;</p>
                    <p className="text-emerald-400">if (idx &lt; 0) idx += capacity;</p>
                    <p className="text-slate-500">// -4 + 7 == 3 -&gt; valid index [0..6]</p>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  In C99/C11, integer division truncates toward zero, so{" "}
                  <code className="font-mono">%</code> preserves the dividend&apos;s negative sign.
                  Adding <code className="font-mono">capacity</code> when{" "}
                  <code className="font-mono">idx &lt; 0</code> keeps every bucket index within{" "}
                  <code className="font-mono">[0, capacity - 1]</code>.
                </p>
              </div>
            )}

            {activeTrap === "malloc_buckets" && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-rose-400">
                  Trap 4: Allocating Bucket Pointers with <code className="font-mono">malloc()</code>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                  <div className="p-3.5 bg-slate-950 rounded-xl border border-rose-900/50 space-y-1">
                    <span className="text-rose-400 font-bold">// BUGGY: Uninitialized Wild Pointers</span>
                    <p className="text-rose-400">ht-&gt;buckets = malloc(M * sizeof(Node *));</p>
                    <p className="text-slate-500">// Empty slots hold garbage addresses!</p>
                  </div>
                  <div className="p-3.5 bg-slate-950 rounded-xl border border-emerald-900/50 space-y-1">
                    <span className="text-emerald-400 font-bold">// SAFE FIX: Zero-Initialize with calloc()</span>
                    <p className="text-emerald-400">ht-&gt;buckets = calloc(M, sizeof(*ht-&gt;buckets));</p>
                    <p className="text-slate-500">// Every bucket head is guaranteed NULL (0x0)</p>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  An uninitialized bucket pointer looks non-NULL to{" "}
                  <code className="font-mono">while (curr != NULL)</code>, immediately dereferencing
                  garbage memory and crashing with <code className="font-mono">SIGSEGV</code>.
                </p>
              </div>
            )}

            {activeTrap === "partial_oom" && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-rose-400">
                  Trap 5: Leaking <code className="font-mono">ht</code> When{" "}
                  <code className="font-mono">calloc(buckets)</code> Fails
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                  <div className="p-3.5 bg-slate-950 rounded-xl border border-rose-900/50 space-y-1">
                    <span className="text-rose-400 font-bold">// BUGGY: Leaks HashTable Header on OOM</span>
                    <p className="text-slate-400">HashTable *ht = malloc(sizeof(*ht));</p>
                    <p className="text-slate-400">ht-&gt;buckets = calloc(M, sizeof(*ht-&gt;buckets));</p>
                    <p className="text-rose-400">if (!ht-&gt;buckets) return NULL; // ht leaked!</p>
                  </div>
                  <div className="p-3.5 bg-slate-950 rounded-xl border border-emerald-900/50 space-y-1">
                    <span className="text-emerald-400 font-bold">// SAFE FIX: Unwind Prior Allocation</span>
                    <p className="text-slate-400">if (!ht-&gt;buckets) &#123;</p>
                    <p className="pl-4 text-emerald-400">free(ht);</p>
                    <p className="pl-4 text-emerald-400">return NULL;</p>
                    <p className="text-slate-400">&#125;</p>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Whenever a constructor performs two sequential heap allocations, failure in the
                  second allocation must free the first allocation before returning{" "}
                  <code className="font-mono">NULL</code>.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 6: COMPLEXITY SUMMARY */}
        <section
          ref={addRef}
          className="reveal-section max-w-5xl mx-auto mb-12 space-y-5"
        >
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>📈</span> Asymptotic Complexity &amp; Load Factor Summary
          </h2>

          <div className="overflow-x-auto bg-slate-900/80 border border-slate-800 rounded-2xl">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/70 text-cyan-300 font-mono">
                  <th className="p-4">Operation</th>
                  <th className="p-4">Average Case (SUHA)</th>
                  <th className="p-4">Worst Case (All Collide)</th>
                  <th className="p-4">Auxiliary Space</th>
                  <th className="p-4">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-slate-300">
                <tr>
                  <td className="p-4 font-mono text-sky-300">ht_create(M)</td>
                  <td className="p-4 font-mono">O(M)</td>
                  <td className="p-4 font-mono">O(M)</td>
                  <td className="p-4 font-mono">O(M)</td>
                  <td className="p-4 text-slate-400">
                    Zero-initializes M bucket pointers via calloc
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-mono text-sky-300">ht_insert(k, v)</td>
                  <td className="p-4 font-mono text-emerald-300">O(1 + α) ≈ O(1)</td>
                  <td className="p-4 font-mono text-amber-300">O(n)</td>
                  <td className="p-4 font-mono">O(1) per node</td>
                  <td className="p-4 text-slate-400">
                    Duplicate check scans bucket chain; head prepend is O(1)
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-mono text-sky-300">ht_search(k)</td>
                  <td className="p-4 font-mono text-emerald-300">O(1 + α) ≈ O(1)</td>
                  <td className="p-4 font-mono text-amber-300">O(n)</td>
                  <td className="p-4 font-mono">O(1)</td>
                  <td className="p-4 text-slate-400">
                    Pointer chasing across scattered heap nodes can miss L1 cache
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-mono text-sky-300">ht_delete(k)</td>
                  <td className="p-4 font-mono text-emerald-300">O(1 + α) ≈ O(1)</td>
                  <td className="p-4 font-mono text-amber-300">O(n)</td>
                  <td className="p-4 font-mono">O(1)</td>
                  <td className="p-4 text-slate-400">
                    Relinks pointers &amp; calls free(); no tombstones needed
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-mono text-sky-300">ht_destroy(&amp;ht)</td>
                  <td className="p-4 font-mono">O(M + n)</td>
                  <td className="p-4 font-mono">O(M + n)</td>
                  <td className="p-4 font-mono">O(1)</td>
                  <td className="p-4 text-slate-400">
                    Visits all M buckets and frees all n heap nodes + header
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 text-xs sm:text-sm text-slate-300 flex flex-wrap items-center justify-between gap-3">
            <span>
              <strong className="text-cyan-300">Total Space Complexity:</strong>{" "}
              <code className="font-mono text-emerald-300">O(M + n)</code> — M bucket pointers (8B
              each on 64-bit) plus n heap nodes (16B each on 64-bit).
            </span>
            <span className="font-mono text-amber-300">
              Load Factor α = n / M (can exceed 1.0; rehash when α &gt; 0.75)
            </span>
          </div>
        </section>

        {/* SECTION 7: RUNNABLE C CODE DEMO */}
        <section
          ref={addRef}
          className="reveal-section max-w-5xl mx-auto mb-12 space-y-4"
        >
          <div>
            <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
              <span>🛠️</span> Runnable Production C Implementation
            </h2>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Dynamic bucket array (M = 7), negative-safe modulo, O(1) head chaining, safe delete, and zero-leak cleanup
            </p>
          </div>
          <EditableCCodeBlock
            code={demoCode}
            initialCode={demoCode}
            title="separate_chaining_demo.c"
          />
        </section>

        {/* SECTION 8: FAQS (25 MCQS) */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate questions={questions} />
        </section>

        {/* SECTION 9: PRINTABLE STUDY NOTE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic Note: Separate Chaining Mechanics (Dynamic Bucket Array, Collision Chaining & Memory Cleanup)"
          />
        </section>

        {/* SECTION 10: MENTOR CARD */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <Teacher topicName="Separate Chaining Mechanics in C" />
        </section>
      </div>
    </>
  );
}
