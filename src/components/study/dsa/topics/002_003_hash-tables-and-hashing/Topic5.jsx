import React, { useEffect, useMemo, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic5_files/topic5_questions";
import noteText from "./topic5_files/topic5_note.txt?raw";
import demoCode from "./topic5_files/ExampleDiscussionBuildingAHighDemo.c?raw";

const TYPE_OPTIONS = ["int", "double", "char *", "size_t", "bool", "float"];
const SCOPE_OPTIONS = ["global", "main()", "for_loop", "helper()"];
const CAPACITY_OPTIONS = [7, 11, 17];
const PRESET_IDENTIFIERS = [
  { name: "count", type: "int", scope: "main()", lineNo: 12 },
  { name: "total", type: "double", scope: "main()", lineNo: 13 },
  { name: "idx", type: "size_t", scope: "for_loop", lineNo: 18 },
  { name: "ptr", type: "char *", scope: "main()", lineNo: 21 },
  { name: "maxVal", type: "int", scope: "global", lineNo: 4 },
  { name: "flag", type: "bool", scope: "helper()", lineNo: 35 },
  { name: "sum", type: "double", scope: "main()", lineNo: 14 },
  { name: "len", type: "size_t", scope: "helper()", lineNo: 36 },
];

const INITIAL_SYMBOLS = [
  { name: "count", type: "int", scope: "main()", lineNo: 12 },
  { name: "total", type: "double", scope: "main()", lineNo: 13 },
  { name: "idx", type: "size_t", scope: "for_loop", lineNo: 18 },
  { name: "ptr", type: "char *", scope: "main()", lineNo: 21 },
  { name: "maxVal", type: "int", scope: "global", lineNo: 4 },
];

function computeDjb2Trace(str) {
  let hash = 5381;
  const steps = [];
  const encoder = new TextEncoder();
  const bytes = encoder.encode(str || "");

  for (let i = 0; i < bytes.length; i++) {
    const byteVal = bytes[i];
    const prevHash = hash;
    hash = (Math.imul(hash, 33) + byteVal) >>> 0;
    steps.push({
      index: i,
      ch: str[i] ?? `0x${byteVal.toString(16)}`,
      ascii: byteVal,
      prevHash,
      nextHash: hash,
    });
  }

  return { rawHash: hash >>> 0, steps };
}

function buildInitialBuckets(capacity) {
  const buckets = Array.from({ length: capacity }, () => []);
  for (const sym of INITIAL_SYMBOLS) {
    const { rawHash } = computeDjb2Trace(sym.name);
    const idx = rawHash % capacity;
    buckets[idx].unshift({
      ...sym,
      rawHash,
    });
  }
  return buckets;
}

export default function Topic5() {
  const sectionRefs = useRef([]);

  // Interactive Compiler Symbol Table Playground State
  const [capacity, setCapacity] = useState(7);
  const [buckets, setBuckets] = useState(() => buildInitialBuckets(7));
  const [nameInput, setNameInput] = useState("flag");
  const [typeInput, setTypeInput] = useState("bool");
  const [scopeInput, setScopeInput] = useState("helper()");
  const [lineInput, setLineInput] = useState("35");

  const [highlightBucket, setHighlightBucket] = useState(3);
  const [highlightKey, setHighlightKey] = useState("ptr");
  const [visitedKeys, setVisitedKeys] = useState([]);
  const [lastActionType, setLastActionType] = useState("READY"); // READY | INSERT | UPDATE | HIT | MISS | DELETE | REHASH
  const [lastProbes, setLastProbes] = useState(0);
  const [traceLog, setTraceLog] = useState([
    "Initialized SymbolTable with M = 7 buckets (calloc). Notice 'total' and 'ptr' both map to bucket[3] via DJB2 % 7.",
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

  const trimmedName = nameInput.trim();
  const liveDjb2 = useMemo(() => computeDjb2Trace(trimmedName), [trimmedName]);
  const liveTargetBucket = trimmedName ? liveDjb2.rawHash % capacity : null;

  const stats = useMemo(() => {
    let totalEntries = 0;
    let maxChain = 0;
    let nonEmptyBuckets = 0;
    for (const chain of buckets) {
      totalEntries += chain.length;
      if (chain.length > maxChain) maxChain = chain.length;
      if (chain.length > 0) nonEmptyBuckets++;
    }
    const loadFactor = totalEntries / capacity;
    return { totalEntries, maxChain, nonEmptyBuckets, loadFactor };
  }, [buckets, capacity]);

  const appendTrace = (line) => {
    setTraceLog((prev) => [line, ...prev].slice(0, 5));
  };

  const handleInsertOrUpdate = () => {
    if (!trimmedName) {
      setLastActionType("MISS");
      appendTrace("[ERROR] sym_put(st, NULL/empty): Identifier name cannot be empty.");
      return;
    }

    const parsedLine = parseInt(lineInput, 10);
    const safeLine = Number.isNaN(parsedLine) || parsedLine < 1 ? 1 : parsedLine;
    const { rawHash } = computeDjb2Trace(trimmedName);
    const idx = rawHash % capacity;

    const existingChain = buckets[idx];
    const matchIndex = existingChain.findIndex((node) => node.name === trimmedName);
    const checked = [];

    if (matchIndex !== -1) {
      for (let i = 0; i <= matchIndex; i++) {
        checked.push(existingChain[i].name);
      }
      const nextBuckets = buckets.map((chain, bIdx) => {
        if (bIdx !== idx) return chain;
        return chain.map((node, nIdx) =>
          nIdx === matchIndex
            ? { ...node, type: typeInput, scope: scopeInput, lineNo: safeLine }
            : node
        );
      });
      setBuckets(nextBuckets);
      setHighlightBucket(idx);
      setHighlightKey(trimmedName);
      setVisitedKeys(checked);
      setLastActionType("UPDATE");
      setLastProbes(matchIndex + 1);
      appendTrace(
        `sym_put("${trimmedName}") -> djb2=${rawHash}, bucket[${idx}], strcmp matched node #${matchIndex + 1} -> UPDATED in-place (${typeInput}, ${scopeInput}, L${safeLine}).`
      );
      return;
    }

    for (let i = 0; i < existingChain.length; i++) {
      checked.push(existingChain[i].name);
    }

    const newNode = {
      name: trimmedName,
      type: typeInput,
      scope: scopeInput,
      lineNo: safeLine,
      rawHash,
    };

    const nextBuckets = buckets.map((chain, bIdx) =>
      bIdx === idx ? [newNode, ...chain] : chain
    );

    setBuckets(nextBuckets);
    setHighlightBucket(idx);
    setHighlightKey(trimmedName);
    setVisitedKeys(checked);
    setLastActionType("INSERT");
    setLastProbes(existingChain.length + 1);
    const collisionNote =
      existingChain.length > 0
        ? ` (collision chain now length ${existingChain.length + 1})`
        : " (bucket was empty)";
    appendTrace(
      `sym_put("${trimmedName}") -> djb2=${rawHash}, bucket[${idx}]${collisionNote} -> malloc(SymbolNode) linked at head.`
    );
  };

  const handleLookup = () => {
    if (!trimmedName) {
      setLastActionType("MISS");
      appendTrace("[ERROR] sym_get(st, empty): Enter an identifier name to look up.");
      return;
    }

    const { rawHash } = computeDjb2Trace(trimmedName);
    const idx = rawHash % capacity;
    const chain = buckets[idx];
    const checked = [];
    let foundNode = null;

    for (let i = 0; i < chain.length; i++) {
      checked.push(chain[i].name);
      if (chain[i].name === trimmedName) {
        foundNode = chain[i];
        break;
      }
    }

    setHighlightBucket(idx);
    setVisitedKeys(checked);
    setLastProbes(checked.length);

    if (foundNode) {
      setHighlightKey(foundNode.name);
      setLastActionType("HIT");
      setTypeInput(foundNode.type);
      setScopeInput(foundNode.scope);
      setLineInput(String(foundNode.lineNo));
      appendTrace(
        `sym_get("${trimmedName}") -> djb2=${rawHash}, bucket[${idx}] -> HIT after ${checked.length} strcmp probe(s): ${foundNode.type} (${foundNode.scope}, L${foundNode.lineNo}).`
      );
    } else {
      setHighlightKey("");
      setLastActionType("MISS");
      appendTrace(
        `sym_get("${trimmedName}") -> djb2=${rawHash}, bucket[${idx}] -> MISS after scanning ${checked.length} node(s).`
      );
    }
  };

  const handleDelete = () => {
    if (!trimmedName) {
      setLastActionType("MISS");
      appendTrace("[ERROR] sym_delete(st, empty): Enter an identifier name to delete.");
      return;
    }

    const { rawHash } = computeDjb2Trace(trimmedName);
    const idx = rawHash % capacity;
    const chain = buckets[idx];
    const matchIndex = chain.findIndex((node) => node.name === trimmedName);

    if (matchIndex === -1) {
      setHighlightBucket(idx);
      setHighlightKey("");
      setVisitedKeys(chain.map((n) => n.name));
      setLastActionType("MISS");
      setLastProbes(chain.length);
      appendTrace(
        `sym_delete("${trimmedName}") -> bucket[${idx}] -> NOT FOUND after ${chain.length} probe(s).`
      );
      return;
    }

    const checked = chain.slice(0, matchIndex + 1).map((n) => n.name);
    const nextBuckets = buckets.map((b, bIdx) =>
      bIdx === idx ? b.filter((n) => n.name !== trimmedName) : b
    );

    const unlinkMode =
      matchIndex === 0
        ? `buckets[${idx}] = curr->next`
        : `prev->next = curr->next`;

    setBuckets(nextBuckets);
    setHighlightBucket(idx);
    setHighlightKey("");
    setVisitedKeys(checked);
    setLastActionType("DELETE");
    setLastProbes(matchIndex + 1);
    appendTrace(
      `sym_delete("${trimmedName}") -> unlinked (${unlinkMode}) -> freed name/type/scope & SymbolNode.`
    );
  };

  const handleChangeCapacity = (newCap) => {
    if (newCap === capacity) return;
    const nextBuckets = Array.from({ length: newCap }, () => []);
    let movedCount = 0;

    for (const chain of buckets) {
      // Iterate in reverse so head-insertion preserves readable visual order
      for (let i = chain.length - 1; i >= 0; i--) {
        const node = chain[i];
        const newIdx = node.rawHash % newCap;
        nextBuckets[newIdx].unshift(node);
        movedCount++;
      }
    }

    setCapacity(newCap);
    setBuckets(nextBuckets);
    setHighlightBucket(trimmedName ? liveDjb2.rawHash % newCap : null);
    setHighlightKey("");
    setVisitedKeys([]);
    setLastActionType("REHASH");
    setLastProbes(0);
    appendTrace(
      `sym_rehash(st, ${newCap}) -> redistributed ${movedCount} existing SymbolNodes via cached node->raw_hash % ${newCap} (0 string reallocations!).`
    );
  };

  const handleSelectPreset = (preset) => {
    setNameInput(preset.name);
    setTypeInput(preset.type);
    setScopeInput(preset.scope);
    setLineInput(String(preset.lineNo));
    const { rawHash } = computeDjb2Trace(preset.name);
    setHighlightBucket(rawHash % capacity);
    setHighlightKey("");
    setVisitedKeys([]);
  };

  const handleResetSample = () => {
    setCapacity(7);
    setBuckets(buildInitialBuckets(7));
    setNameInput("flag");
    setTypeInput("bool");
    setScopeInput("helper()");
    setLineInput("35");
    setHighlightBucket(3);
    setHighlightKey("ptr");
    setVisitedKeys([]);
    setLastActionType("READY");
    setLastProbes(0);
    setTraceLog([
      "Reset SymbolTable to 5 C declarations across M = 7 buckets. Click 'Insert / Update' to add 'flag', or try Lookup/Rehash!",
    ]);
  };

  const handleClearAll = () => {
    setBuckets(Array.from({ length: capacity }, () => []));
    setHighlightBucket(null);
    setHighlightKey("");
    setVisitedKeys([]);
    setLastActionType("READY");
    setLastProbes(0);
    appendTrace(`sym_destroy() + sym_create(${capacity}): All heap SymbolNodes freed; ${capacity} NULL buckets ready.`);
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
        <header ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg">
            <span>⚡</span>
            <span>DSA Module 002_003 · Topic 5</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Example &amp; Discussion: Building a High-Speed String Dictionary / Symbol Table in C
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
            How do C compilers track thousands of variable names, data types, and scopes without slowing to a crawl?
            Let&apos;s design a leak-free <code className="text-cyan-300 font-mono">SymbolTable</code> powered by the{" "}
            <code className="text-sky-300 font-mono">DJB2</code> string hash,{" "}
            <code className="text-emerald-300 font-mono">Separate Chaining</code>, and deep-copied string ownership.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">
              Course: DSA-C-205
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400">
              Coder &amp; AccoTax (Barrackpore Lab)
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400">
              Mentor: Sukanta Hui
            </span>
          </div>
        </header>

        {/* SECTION 2: PLAIN-ENGLISH ANALOGY & TEACHER'S DESK DIALOGUE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                🗂️
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher&apos;s Desk: The Compiler&apos;s Labeled Cubby Cabinet
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Plain-English Analogy &amp; Barrackpore Lab Classroom Dialogue
                </p>
              </div>
            </div>

            {/* 3-Card Plain-English Analogy */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-cyan-400 font-bold">1. Why Scanning Lists Fails</div>
                <p className="leading-relaxed">
                  Imagine a compiler reading 10,000 lines of C code. If it kept variables like{" "}
                  <code className="text-cyan-300 font-mono">count</code>,{" "}
                  <code className="text-sky-300 font-mono">total</code>, and{" "}
                  <code className="text-emerald-300 font-mono">idx</code> in one long list, checking every variable reference would mean comparing thousands of names one by one.
                </p>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-sky-400 font-bold">2. The DJB2 Barcode Stamp</div>
                <p className="leading-relaxed">
                  Instead of searching blindly, we feed each identifier through <code className="text-sky-300 font-mono">djb2_hash</code>: start at{" "}
                  <code className="font-mono text-amber-300">5381</code>, then for every character compute{" "}
                  <code className="font-mono text-cyan-300">hash * 33 + c</code>. Modulo table size <code className="font-mono">M</code> instantly names the exact cubby drawer!
                </p>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-emerald-400 font-bold">3. Laminated Namecards in Drawers</div>
                <p className="leading-relaxed">
                  If <code className="font-mono text-sky-300">total</code> and <code className="font-mono text-amber-300">ptr</code> both land in Drawer #3, they hang together on a tiny linked chain (<code className="font-mono">SymbolNode</code>). Each card owns its own copied name, type, and scope so temporary input buffers never corrupt the cabinet.
                </p>
              </div>
            </div>

            {/* Classroom Dialogue */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3.5">
              <h3 className="text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base">
                <span>💬</span> Barrackpore Lab Classroom Discussion
              </h3>
              <div className="space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300 leading-relaxed">
                <p>
                  <strong className="text-emerald-400">Swadeep:</strong>{" "}
                  <em>
                    &quot;Sir, when building our symbol table in C, why can&apos;t <code className="font-mono text-rose-300">sym_put</code> just assign <code className="font-mono text-rose-300">node-&gt;name = token_buf;</code> instead of calling <code className="font-mono text-cyan-300">malloc</code> and <code className="font-mono text-cyan-300">memcpy</code> for every string?&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    &quot;Think about what the lexer does on the very next word, Swadeep! It reuses that same <code className="font-mono">char token_buf[64]</code> stack buffer to read the next identifier. If <code className="font-mono">node-&gt;name</code> only stored an alias pointer, every old symbol in your table would magically rename itself—or turn into a dangling pointer once that function returns!&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-sky-400">Tuhina:</strong>{" "}
                  <em>
                    &quot;Makes sense! And why does Dan Bernstein&apos;s DJB2 multiply by <code className="font-mono text-amber-300">33</code> using <code className="font-mono text-cyan-300">((hash &lt;&lt; 5) + hash) + c</code>?&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    &quot;Because <code className="font-mono">hash &lt;&lt; 5</code> is <code className="font-mono">hash * 32</code>, plus <code className="font-mono">hash</code> gives <code className="font-mono">33 * hash</code> using just one bit-shift and one addition! Starting at <code className="font-mono">5381</code> with multiplier <code className="font-mono">33</code> spreads short C identifiers like <code className="font-mono">idx</code>, <code className="font-mono">i</code>, and <code className="font-mono">sum</code> surprisingly evenly.&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-purple-400">Abhronila:</strong>{" "}
                  <em>
                    &quot;Wait Sir, what if someone passes a string with an accented byte like <code className="font-mono">0xE9</code>? On GCC Windows/Linux, <code className="font-mono">char</code> is signed—won&apos;t adding a negative value mess up the hash?&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    &quot;Sharp eye, Abhronila! Always cast <code className="font-mono text-emerald-300">(unsigned char)(*str++)</code> before adding to <code className="font-mono text-emerald-300">uint32_t hash</code>. That keeps every byte cleanly in <code className="font-mono">0..255</code> and guarantees unsigned wraparound modulo 2³² instead of signed overflow Undefined Behavior.&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-amber-400">Debangshu:</strong>{" "}
                  <em>
                    &quot;Why did we pick Separate Chaining over Linear Probing here, and what happens when the table fills up?&quot;
                  </em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                  <em>
                    &quot;With Separate Chaining, deleting a temporary loop variable never leaves tombstone clutter, and compiler AST nodes can safely hold pointers to <code className="font-mono">SymbolNode</code> even during <code className="font-mono">sym_rehash()</code>! Best of all, because each node caches <code className="font-mono text-sky-300">raw_hash</code>, resizing at load factor α &gt; 0.75 just relinks pointers without re-scanning strings.&quot;
                  </em>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE COMPILER SYMBOL TABLE LOOKUP PLAYGROUND */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            {/* Title + Live Metrics */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🔬</span> Compiler Symbol Table Lookup Playground
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Insert, update, look up, or delete C variable names with{" "}
                  <code className="text-cyan-300 font-mono">type</code> &amp;{" "}
                  <code className="text-sky-300 font-mono">scope</code> metadata using{" "}
                  <code className="text-emerald-300 font-mono">DJB2 + Separate Chaining</code>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400">
                  Entries (N): <strong className="text-white">{stats.totalEntries}</strong>
                </span>
                <span className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-sky-400">
                  Buckets (M): <strong className="text-white">{capacity}</strong>
                </span>
                <span
                  className={`px-2.5 py-1.5 rounded-lg bg-slate-950 border text-xs font-mono ${
                    stats.loadFactor > 0.75
                      ? "border-amber-500/60 text-amber-300"
                      : "border-slate-800 text-emerald-400"
                  }`}
                >
                  Load α: <strong className="text-white">{stats.loadFactor.toFixed(2)}</strong>
                </span>
                <span className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-purple-300">
                  Max Chain: <strong className="text-white">{stats.maxChain}</strong>
                </span>
                <span className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-amber-300">
                  Last Probes: <strong className="text-white">{lastProbes}</strong>
                </span>
              </div>
            </div>

            {/* Load factor warning banner */}
            {stats.loadFactor > 0.75 && (
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-amber-950/40 border border-amber-500/40 text-xs text-amber-200">
                <span>
                  ⚠️ Load factor <strong>α = {stats.loadFactor.toFixed(2)}</strong> exceeded <strong>0.75</strong>! Chains are lengthening—trigger a rehash to distribute entries across more prime buckets.
                </span>
                {capacity < 17 && (
                  <button
                    onClick={() => handleChangeCapacity(capacity === 7 ? 11 : 17)}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold font-mono transition"
                  >
                    Rehash M → {capacity === 7 ? 11 : 17}
                  </button>
                )}
              </div>
            )}

            {/* Quick Presets & Capacity Selector */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-mono text-slate-400 mr-1">Quick Variables:</span>
                {PRESET_IDENTIFIERS.map((preset) => (
                  <button
                    key={preset.name}
                    onClick={() => handleSelectPreset(preset)}
                    className={`px-2.5 py-1 rounded-md font-mono text-xs border transition ${
                      trimmedName === preset.name
                        ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                        : "bg-slate-900 border-slate-800 text-slate-300 hover:border-cyan-500/50"
                    }`}
                  >
                    {preset.name}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-mono text-slate-400 mr-1">Table Size M:</span>
                {CAPACITY_OPTIONS.map((cap) => (
                  <button
                    key={cap}
                    onClick={() => handleChangeCapacity(cap)}
                    className={`px-2.5 py-1 rounded-md font-mono text-xs font-bold border transition ${
                      capacity === cap
                        ? "bg-sky-500 text-slate-950 border-sky-400"
                        : "bg-slate-900 text-slate-300 border-slate-800 hover:border-sky-500/50"
                    }`}
                  >
                    {cap}
                  </button>
                ))}
              </div>
            </div>

            {/* Symbol Form & Operations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-950/70 border border-slate-800 rounded-xl p-4">
              <div className="space-y-1">
                <label className="text-[11px] font-mono text-slate-400 uppercase">Identifier Key</label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="e.g. count"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm font-mono text-cyan-300 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono text-slate-400 uppercase">C Type Metadata</label>
                <select
                  value={typeInput}
                  onChange={(e) => setTypeInput(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm font-mono text-sky-300 focus:outline-none focus:border-sky-400"
                >
                  {TYPE_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono text-slate-400 uppercase">Lexical Scope</label>
                <select
                  value={scopeInput}
                  onChange={(e) => setScopeInput(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm font-mono text-emerald-300 focus:outline-none focus:border-emerald-400"
                >
                  {SCOPE_OPTIONS.map((sc) => (
                    <option key={sc} value={sc}>
                      {sc}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono text-slate-400 uppercase">Source Line #</label>
                <input
                  type="number"
                  min="1"
                  max="9999"
                  value={lineInput}
                  onChange={(e) => setLineInput(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm font-mono text-amber-300 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-4 flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  onClick={handleInsertOrUpdate}
                  className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-md shadow-cyan-950/60"
                >
                  ➕ Insert / Update (sym_put)
                </button>
                <button
                  onClick={handleLookup}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm transition shadow-md shadow-emerald-950/60"
                >
                  🔍 Lookup (sym_get)
                </button>
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 rounded-xl bg-rose-600/90 hover:bg-rose-500 text-white font-bold text-xs sm:text-sm transition"
                >
                  🗑️ Delete (sym_delete)
                </button>
                <button
                  onClick={handleResetSample}
                  className="ml-auto px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition"
                >
                  Reset Sample
                </button>
                <button
                  onClick={handleClearAll}
                  className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 font-semibold text-xs border border-slate-800 transition"
                >
                  Clear All
                </button>
              </div>
            </div>

            {/* Live DJB2 Character-by-Character Hash Trace */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  Live DJB2 Hash Trace for{" "}
                  <span className="text-cyan-300 font-bold">
                    &quot;{trimmedName || ""}&quot;
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                    seed = <strong className="text-amber-300">5381</strong>
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-sky-300">
                    raw_hash = <strong className="text-white">{liveDjb2.rawHash}</strong>
                  </span>
                  <span className="px-2 py-0.5 rounded bg-cyan-950/70 border border-cyan-500/40 text-cyan-300">
                    {liveDjb2.rawHash} % {capacity} ={" "}
                    <strong className="text-white">
                      bucket[{liveTargetBucket !== null ? liveTargetBucket : 5381 % capacity}]
                    </strong>
                  </span>
                </div>
              </div>

              {liveDjb2.steps.length === 0 ? (
                <div className="text-xs font-mono text-slate-400 bg-slate-900/70 border border-slate-800 rounded-lg p-3">
                  Empty string &quot;&quot;: loop skips 0 bytes and returns initial DJB2 seed <strong className="text-amber-300">5381</strong> (bucket[{5381 % capacity}]).
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  {liveDjb2.steps.map((step) => (
                    <div
                      key={step.index}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono space-y-0.5"
                    >
                      <div className="text-cyan-300 font-bold">
                        &apos;{step.ch}&apos; <span className="text-slate-400">({step.ascii})</span>
                      </div>
                      <div className="text-slate-400">
                        {step.prevHash} * 33 + {step.ascii}
                      </div>
                      <div className="text-emerald-300 font-semibold">→ {step.nextHash}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Separate Chaining Bucket Array Visualization */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  Bucket Array (<code className="text-cyan-300">SymbolNode **buckets</code>) — click any node card to inspect/edit
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  Status:{" "}
                  <strong
                    className={
                      lastActionType === "HIT" || lastActionType === "INSERT"
                        ? "text-emerald-400"
                        : lastActionType === "UPDATE" || lastActionType === "REHASH"
                        ? "text-amber-300"
                        : lastActionType === "MISS" || lastActionType === "DELETE"
                        ? "text-rose-400"
                        : "text-cyan-300"
                    }
                  >
                    {lastActionType}
                  </strong>
                </span>
              </div>

              <div className="space-y-2 bg-slate-950/90 border border-slate-800 rounded-xl p-4">
                {buckets.map((chain, bIdx) => {
                  const isTargetBucket = bIdx === highlightBucket || bIdx === liveTargetBucket;
                  const isActiveActionBucket = bIdx === highlightBucket;

                  return (
                    <div
                      key={bIdx}
                      className={`flex flex-col sm:flex-row sm:items-center gap-2.5 p-2.5 rounded-xl border transition-all ${
                        isActiveActionBucket
                          ? "bg-cyan-950/25 border-cyan-500/60 shadow-md shadow-cyan-950/30"
                          : isTargetBucket
                          ? "bg-slate-900/90 border-sky-500/40"
                          : "bg-slate-900/50 border-slate-800/80"
                      }`}
                    >
                      {/* Bucket Head Slot */}
                      <div
                        className={`shrink-0 w-28 px-2.5 py-1.5 rounded-lg border font-mono text-xs flex items-center justify-between ${
                          isActiveActionBucket
                            ? "bg-cyan-500/15 border-cyan-400 text-cyan-200 font-bold"
                            : "bg-slate-950 border-slate-800 text-slate-300"
                        }`}
                      >
                        <span>buckets[{bIdx}]</span>
                        <span className="text-[10px] text-slate-400">({chain.length})</span>
                      </div>

                      {/* Linked Chain */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-slate-500 font-mono text-xs select-none">→</span>
                        {chain.length === 0 ? (
                          <span className="px-2 py-1 rounded bg-slate-950 border border-slate-800/80 font-mono text-[11px] text-slate-500">
                            NULL
                          </span>
                        ) : (
                          chain.map((node) => {
                            const isHighlightedNode =
                              bIdx === highlightBucket && node.name === highlightKey;
                            const wasVisited =
                              bIdx === highlightBucket && visitedKeys.includes(node.name);

                            return (
                              <React.Fragment key={node.name}>
                                <button
                                  type="button"
                                  onClick={() => handleSelectPreset(node)}
                                  className={`text-left px-3 py-1.5 rounded-lg border font-mono text-xs transition-all cursor-pointer ${
                                    isHighlightedNode
                                      ? lastActionType === "UPDATE"
                                        ? "bg-amber-950/60 border-amber-400 text-amber-100 shadow-lg scale-[1.02]"
                                        : "bg-emerald-950/60 border-emerald-400 text-emerald-100 shadow-lg scale-[1.02]"
                                      : wasVisited
                                      ? "bg-sky-950/50 border-sky-500/60 text-sky-200"
                                      : "bg-slate-950 border-slate-700/80 text-slate-200 hover:border-cyan-500/60"
                                  }`}
                                >
                                  <div className="flex items-center gap-2">
                                    <span className="font-bold text-cyan-300">{node.name}</span>
                                    <span className="px-1.5 py-0.5 rounded bg-sky-950/70 border border-sky-700/50 text-sky-300 text-[10px]">
                                      {node.type}
                                    </span>
                                    <span className="px-1.5 py-0.5 rounded bg-emerald-950/70 border border-emerald-700/50 text-emerald-300 text-[10px]">
                                      {node.scope}
                                    </span>
                                    <span className="text-[10px] text-slate-400">L{node.lineNo}</span>
                                  </div>
                                  <div className="text-[10px] text-slate-500 mt-0.5">
                                    raw_hash: {node.rawHash}
                                  </div>
                                </button>
                                <span className="text-cyan-600 font-mono text-xs select-none">→</span>
                              </React.Fragment>
                            );
                          })
                        )}
                        {chain.length > 0 && (
                          <span className="px-2 py-1 rounded bg-slate-950 border border-slate-800/80 font-mono text-[11px] text-slate-500">
                            NULL
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* C Execution Trace Log */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                C Execution Trace Log (latest on top)
              </div>
              <div className="space-y-1 font-mono text-xs">
                {traceLog.map((entry, idx) => (
                  <div
                    key={idx}
                    className={idx === 0 ? "text-cyan-300" : "text-slate-400"}
                  >
                    {idx === 0 ? "▶ " : "• "}
                    {entry}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: DEEP MECHANICS, CORNER CASES & COMPLEXITY */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>📚</span> Core Architecture, Memory Ownership &amp; Corner Cases
          </h2>

          {/* 4 Mechanics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
                <span>1️⃣</span> DJB2 Shift-Add Mechanics
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Initializing <code className="text-amber-300 font-mono">uint32_t hash = 5381u;</code> and computing{" "}
                <code className="text-cyan-300 font-mono">((hash &lt;&lt; 5) + hash) + c</code> multiplies{" "}
                <code className="font-mono">hash</code> by 33 on every character without slow division or heavy cryptographic rounds.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
                <li>
                  Unsigned <code className="text-slate-200 font-mono">uint32_t</code> guarantees well-defined wraparound mod 2³².
                </li>
                <li>
                  Prime-like seed <code className="text-slate-200 font-mono">5381</code> separates short strings like{" "}
                  <code className="font-mono">&quot;a&quot;</code> and <code className="font-mono">&quot;aa&quot;</code>.
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-400 flex items-center gap-2">
                <span>2️⃣</span> Deep-Copy Ownership (<code className="font-mono text-base">dup_string</code>)
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                A <code className="text-sky-300 font-mono">SymbolNode</code> must never borrow a parser&apos;s temporary buffer. Each node allocates independent heap copies of{" "}
                <code className="font-mono">name</code>, <code className="font-mono">type</code>, and <code className="font-mono">scope</code>.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
                <li>
                  Check <code className="text-slate-200 font-mono">!name || !type || !scope</code> before linking into buckets.
                </li>
                <li>
                  On in-place updates, allocate new metadata strings <em>before</em> calling <code className="font-mono">free()</code> on the old ones.
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                <span>3️⃣</span> Content Equality vs Pointer Equality
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Hash collisions mean two distinct strings can land in the same bucket. We verify an exact match using{" "}
                <code className="text-emerald-300 font-mono">strcmp(curr-&gt;name, name) == 0</code>—never{" "}
                <code className="text-rose-300 font-mono">curr-&gt;name == name</code>.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
                <li>
                  <code className="font-mono">==</code> compares memory addresses, which always differ between caller buffers and heap copies.
                </li>
                <li>
                  <code className="font-mono">sym_put</code> updates existing nodes in-place instead of creating duplicates.
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-amber-400 flex items-center gap-2">
                <span>4️⃣</span> Zero-Copy Rehash via Cached <code className="font-mono text-base">raw_hash</code>
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                When <code className="font-mono">(count + 1) * 4 &gt; capacity * 3</code> (load α &gt; 0.75),{" "}
                <code className="text-amber-300 font-mono">sym_rehash</code> allocates a larger <code className="font-mono">calloc</code> bucket array and moves existing nodes via{" "}
                <code className="font-mono">curr-&gt;raw_hash % new_capacity</code>.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
                <li>
                  Zero re-hashing of string characters and zero string reallocations!
                </li>
                <li>
                  Save <code className="font-mono">next_node = curr-&gt;next</code> before moving <code className="font-mono">curr</code> into the new chain.
                </li>
              </ul>
            </div>
          </div>

          {/* Corner Cases & Traps */}
          <div className="bg-slate-900/80 border border-rose-500/30 rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-rose-300 flex items-center gap-2">
              <span>⚠️</span> Critical Corner Cases &amp; C Implementation Traps
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1.5">
                <div className="font-bold text-rose-400">Trap 1: Signed char Sign-Extension</div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Without <code className="text-cyan-300 font-mono">(unsigned char)</code>, bytes &ge; 128 become negative values (-128..-1), corrupting the hash accumulator differently across CPUs.
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1.5">
                <div className="font-bold text-rose-400">Trap 2: Freeing Parent Before Child Strings</div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Calling <code className="text-rose-300 font-mono">free(node)</code> before <code className="text-emerald-300 font-mono">free(node-&gt;name)</code> causes Use-After-Free or leaks 3 heap blocks per symbol.
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1.5">
                <div className="font-bold text-amber-300">Corner Case: Empty String &quot;&quot; vs NULL</div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  An empty string <code className="font-mono">&quot;&quot;</code> is valid C memory (hashing to <code className="font-mono">5381</code>), whereas passing <code className="font-mono">NULL</code> must return early before touching <code className="font-mono">strcmp</code>.
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1.5">
                <div className="font-bold text-sky-300">Corner Case: Variable Shadowing Across Scopes</div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  If an inner <code className="font-mono">for</code> loop re-declares <code className="font-mono">idx</code>, a production compiler uses either a stack of per-scope symbol tables or a compound key <code className="font-mono">(name, scope)</code>.
                </p>
              </div>
            </div>
          </div>

          {/* Asymptotic Complexity Summary */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-emerald-300 flex items-center gap-2">
              <span>📊</span> Asymptotic Complexity Summary (L = key length, N = symbols, M = buckets)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm font-mono">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2.5 px-3">Operation</th>
                    <th className="py-2.5 px-3">Average Time</th>
                    <th className="py-2.5 px-3">Worst-Case Time</th>
                    <th className="py-2.5 px-3">Auxiliary Space</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-slate-300">
                  <tr>
                    <td className="py-2.5 px-3 text-cyan-300">djb2_hash(name)</td>
                    <td className="py-2.5 px-3 text-emerald-300">O(L)</td>
                    <td className="py-2.5 px-3">O(L)</td>
                    <td className="py-2.5 px-3">O(1)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 text-cyan-300">sym_put(st, name, meta)</td>
                    <td className="py-2.5 px-3 text-emerald-300">O(L) amortized</td>
                    <td className="py-2.5 px-3 text-amber-300">O(N · L)</td>
                    <td className="py-2.5 px-3">O(L) per new entry</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 text-cyan-300">sym_get(st, name)</td>
                    <td className="py-2.5 px-3 text-emerald-300">O(L)</td>
                    <td className="py-2.5 px-3 text-amber-300">O(N · L)</td>
                    <td className="py-2.5 px-3">O(1)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 text-cyan-300">sym_delete(st, name)</td>
                    <td className="py-2.5 px-3 text-emerald-300">O(L)</td>
                    <td className="py-2.5 px-3 text-amber-300">O(N · L)</td>
                    <td className="py-2.5 px-3">O(1)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 text-cyan-300">sym_rehash(st, M_new)</td>
                    <td className="py-2.5 px-3 text-sky-300">O(N + M_new)</td>
                    <td className="py-2.5 px-3 text-sky-300">O(N + M_new)</td>
                    <td className="py-2.5 px-3">O(M_new) pointer array</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 text-cyan-300">sym_destroy(st)</td>
                    <td className="py-2.5 px-3 text-sky-300">O(N + M)</td>
                    <td className="py-2.5 px-3 text-sky-300">O(N + M)</td>
                    <td className="py-2.5 px-3">O(1)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SECTION 5: RUNNABLE PRODUCTION C IMPLEMENTATION */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <span>🛠️</span> Complete Leak-Free C Symbol Table Implementation
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Compiles cleanly with <code className="text-cyan-300 font-mono">gcc -D__USE_MINGW_ANSI_STDIO=1 -Wall -Wextra -Werror</code>. Includes DJB2 hashing, deep-copied metadata, automatic rehashing at α &gt; 0.75, in-place updates, deletion, and full heap teardown.
          </p>
          <EditableCCodeBlock
            code={demoCode}
            initialCode={demoCode}
            title="ExampleDiscussionBuildingAHighDemo.c"
          />
        </section>

        {/* SECTION 6: 25-QUESTION ASSESSMENT */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate
            title="Topic 5 Assessment: String Dictionary &amp; Symbol Table in C (25 MCQs)"
            questions={questions}
          />
        </section>

        {/* SECTION 7: PRINTABLE PLAIN-TEXT STUDY NOTE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            filename="topic5_symbol_table_note.txt"
            title="Printable Study Note: Building a High-Speed String Dictionary / Symbol Table in C"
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
