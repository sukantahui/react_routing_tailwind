import React, { useEffect, useMemo, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic0_files/topic0_questions";
import noteText from "./topic0_files/topic0_note.txt?raw";
import demoCode from "./topic0_files/hash_table_demo.c?raw";

const GOLDEN_RATIO_CONJUGATE = 0.6180339887498949;
const BAD_MULTIPLIER = 0.5;
const KNUTH_FIXED_32 = 2654435769;

const PRESET_KEYS = [
  { label: "Swadeep", tag: "Name" },
  { label: "Tuhina", tag: "Name" },
  { label: "Abhronila", tag: "Name" },
  { label: "Debangshu", tag: "Name" },
  { label: "cat", tag: "Anagram" },
  { label: "act", tag: "Anagram" },
  { label: "1040", tag: "Aligned Int" },
  { label: "-17", tag: "Negative Int" },
];

const PRESET_M = [
  { value: 7, note: "Prime" },
  { value: 11, note: "Prime" },
  { value: 13, note: "Prime" },
  { value: 16, note: "2^4" },
  { value: 17, note: "Prime" },
  { value: 31, note: "Prime" },
  { value: 32, note: "2^5" },
];

const BATCH_ALIGNED_INTS = [1008, 1024, 1040, 1056, 1072, 1088, 1104, 1120];
const BATCH_STUDENT_NAMES = ["Swadeep", "Tuhina", "Abhronila", "Debangshu", "Sukanta", "cat", "act", "tac"];

function isPrimeNumber(n) {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function getPowerOfTwoExponent(n) {
  if (n < 2 || (n & (n - 1)) !== 0) return null;
  return Math.round(Math.log2(n));
}

function safeMod(k, m) {
  const rem = k % m;
  return rem < 0 ? rem + m : rem;
}

function deriveNumericKey(rawInput) {
  const trimmed = rawInput.trim();
  if (/^-?\d+$/.test(trimmed)) {
    const parsed = Number.parseInt(trimmed, 10);
    if (Number.isSafeInteger(parsed)) {
      return {
        k: parsed,
        isDirectInteger: true,
        derivationLabel: `Direct integer key k = ${parsed}`,
      };
    }
  }

  // Deterministic ASCII/UTF-8 byte-sum polynomial fold for non-integer strings
  const bytes = new TextEncoder().encode(rawInput);
  let sum = 0;
  for (let i = 0; i < bytes.length; i += 1) {
    sum += bytes[i] * (i + 1);
  }
  return {
    k: sum,
    isDirectInteger: false,
    derivationLabel:
      bytes.length === 0
        ? "Empty string -> fallback integer key k = 0"
        : `Weighted ASCII sum k = ${sum} (from ${bytes.length} byte${bytes.length > 1 ? "s" : ""})`,
  };
}

function computeDjb2Trace(rawInput, tableSize) {
  const bytes = new TextEncoder().encode(rawInput);
  let hash = 5381 >>> 0;
  const steps = [
    {
      index: 0,
      charLabel: "INIT",
      byteVal: null,
      hexByte: "--",
      binByte: "--------",
      prevHash: null,
      shifted: null,
      mult33: null,
      nextHash: hash,
      bucket: hash % tableSize,
    },
  ];

  for (let i = 0; i < bytes.length; i += 1) {
    const c = bytes[i];
    const prevHash = hash;
    const shifted = (prevHash << 5) >>> 0;
    const mult33 = (shifted + prevHash) >>> 0;
    const nextHash = (mult33 + c) >>> 0;

    let charLabel = `? (0x${c.toString(16).toUpperCase()})`;
    if (c >= 32 && c <= 126) {
      charLabel = String.fromCharCode(c);
    }

    steps.push({
      index: i + 1,
      charLabel,
      byteVal: c,
      hexByte: `0x${c.toString(16).toUpperCase().padStart(2, "0")}`,
      binByte: c.toString(2).padStart(8, "0"),
      prevHash,
      shifted,
      mult33,
      nextHash,
      bucket: nextHash % tableSize,
    });

    hash = nextHash;
  }

  return {
    finalHash: hash,
    finalBucket: hash % tableSize,
    steps,
  };
}

export default function Topic0() {
  const sectionRefs = useRef([]);

  // Interactive Hash Function Explorer State
  const [inputKey, setInputKey] = useState("Swadeep");
  const [tableSize, setTableSize] = useState(13);
  const [useGoldenRatio, setUseGoldenRatio] = useState(true);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [batchMode, setBatchMode] = useState("ints"); // "ints" | "names"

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

  const multiplierA = useGoldenRatio ? GOLDEN_RATIO_CONJUGATE : BAD_MULTIPLIER;

  const keyInfo = useMemo(() => deriveNumericKey(inputKey), [inputKey]);

  const djb2Result = useMemo(
    () => computeDjb2Trace(inputKey, tableSize),
    [inputKey, tableSize]
  );

  // Reset active step to final step or clamp when string length changes
  useEffect(() => {
    setActiveStepIdx(djb2Result.steps.length - 1);
    setIsAutoPlaying(false);
  }, [inputKey, tableSize, djb2Result.steps.length]);

  useEffect(() => {
    if (!isAutoPlaying) return undefined;
    const timer = setInterval(() => {
      setActiveStepIdx((prev) => {
        if (prev >= djb2Result.steps.length - 1) {
          setIsAutoPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 850);
    return () => clearInterval(timer);
  }, [isAutoPlaying, djb2Result.steps.length]);

  const divisionCalc = useMemo(() => {
    const k = keyInfo.k;
    const rawCMod = k % tableSize;
    const safeBucket = safeMod(k, tableSize);
    const quotient = Math.trunc(k / tableSize);
    return {
      k,
      rawCMod,
      safeBucket,
      quotient,
      hadNegativeTrap: rawCMod < 0,
    };
  }, [keyInfo.k, tableSize]);

  const multCalc = useMemo(() => {
    const absK = Math.abs(keyInfo.k);
    const product = absK * multiplierA;
    const frac = product - Math.floor(product);
    const scaled = tableSize * frac;
    const bucket = Math.floor(scaled);
    const pow2Exp = getPowerOfTwoExponent(tableSize);
    const fixedBucket =
      pow2Exp !== null
        ? ((Math.imul(absK >>> 0, KNUTH_FIXED_32) >>> 0) >>> (32 - pow2Exp))
        : null;
    return {
      absK,
      product,
      frac,
      scaled,
      bucket,
      pow2Exp,
      fixedBucket,
    };
  }, [keyInfo.k, multiplierA, tableSize]);

  const tableKind = useMemo(() => {
    const pow2 = getPowerOfTwoExponent(tableSize);
    if (isPrimeNumber(tableSize)) {
      return {
        label: "PRIME M (Ideal for Division)",
        badgeClass: "bg-emerald-950/80 border-emerald-500/40 text-emerald-300",
      };
    }
    if (pow2 !== null) {
      return {
        label: `POWER OF 2 (2^${pow2} · Weak for Division, Fast for Knuth)`,
        badgeClass: "bg-amber-950/80 border-amber-500/40 text-amber-300",
      };
    }
    return {
      label: "COMPOSITE M (Watch for factor clustering)",
      badgeClass: "bg-sky-950/80 border-sky-500/40 text-sky-300",
    };
  }, [tableSize]);

  const batchSummary = useMemo(() => {
    const countCollisions = (buckets) => {
      const seen = new Map();
      let collisions = 0;
      buckets.forEach((b) => {
        const c = seen.get(b) || 0;
        if (c >= 1) collisions += 1;
        seen.set(b, c + 1);
      });
      return collisions;
    };

    if (batchMode === "ints") {
      const rows = BATCH_ALIGNED_INTS.map((val) => ({
        label: String(val),
        div: safeMod(val, tableSize),
        mul: Math.floor(tableSize * ((val * multiplierA) - Math.floor(val * multiplierA))),
        djb2: computeDjb2Trace(String(val), tableSize).finalBucket,
      }));
      return {
        title: "Aligned Decimal/Binary IDs (step +16)",
        rows,
        divCollisions: countCollisions(rows.map((r) => r.div)),
        mulCollisions: countCollisions(rows.map((r) => r.mul)),
        djb2Collisions: countCollisions(rows.map((r) => r.djb2)),
      };
    }

    const rows = BATCH_STUDENT_NAMES.map((name) => {
      const derived = deriveNumericKey(name).k;
      return {
        label: name,
        div: safeMod(derived, tableSize),
        mul: Math.floor(tableSize * ((derived * multiplierA) - Math.floor(derived * multiplierA))),
        djb2: computeDjb2Trace(name, tableSize).finalBucket,
      };
    });
    return {
      title: "Barrackpore Roster + Anagrams",
      rows,
      divCollisions: countCollisions(rows.map((r) => r.div)),
      mulCollisions: countCollisions(rows.map((r) => r.mul)),
      djb2Collisions: countCollisions(rows.map((r) => r.djb2)),
    };
  }, [batchMode, multiplierA, tableSize]);

  const activeStep =
    djb2Result.steps[Math.min(activeStepIdx, djb2Result.steps.length - 1)];

  const handleStartAutoPlay = () => {
    setActiveStepIdx(0);
    setIsAutoPlaying(true);
  };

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
            <span>#️⃣</span>
            <span>DSA Module 002_003 · Topic 0</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Hash Function Design: Division method, Multiplication method, and DJB2 string hashing algorithm
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Learn how raw integers and variable-length C strings map deterministically into fixed bucket indices{" "}
            <code className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-300 font-mono text-xs sm:text-sm">
              0 .. M - 1
            </code>{" "}
            without negative-modulo crashes, bit-alignment clustering, or signed-char sign extension.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2">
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

        {/* SECTION 2: FRIENDLY TEACHER'S DESK & CLASSROOM DIALOGUE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                👨‍🏫
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher's Desk: The Mailroom Pigeonhole Analogy
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Sukanta Hui &amp; Barrackpore Lab Classroom Dialogue
                </p>
              </div>
            </div>

            <div className="space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base">
              {/* Plain-English Analogy */}
              <div className="bg-slate-950/75 border border-slate-800 rounded-xl p-5 space-y-3">
                <h3 className="text-cyan-400 font-bold flex items-center gap-2 text-base">
                  <span>📮</span> Plain-English Analogy: Instant Mailbox Routing
                </h3>
                <p>
                  Imagine a hostel mailroom at Barrackpore with{" "}
                  <strong className="text-cyan-200">M numbered pigeonholes</strong> (labeled{" "}
                  <code className="text-sky-300 font-mono text-xs bg-slate-900 px-1.5 py-0.5 rounded">0</code> through{" "}
                  <code className="text-sky-300 font-mono text-xs bg-slate-900 px-1.5 py-0.5 rounded">M - 1</code>)
                  serving thousands of students. If letters were stacked in a single unsorted pile, finding Tuhina's
                  parcel would force you to read every envelope one by one —{" "}
                  <strong className="text-amber-300">O(n)</strong> work.
                </p>
                <p>
                  Instead, a <strong className="text-emerald-300">hash function</strong> acts like an instant routing
                  formula taped above the desk: feed in a roll number or student name, perform a tiny deterministic
                  calculation, and it tells you the exact box number in <strong className="text-emerald-300">O(1)</strong>{" "}
                  steps. The catch? A careless formula — like using only the last digit when every roll number ends in{" "}
                  <code className="text-amber-300 font-mono text-xs">0</code> — dumps everyone's mail into{" "}
                  <strong className="text-amber-300">Box #0</strong> while Boxes #1–#9 sit dusty and empty.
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
                      "Sir, I used <code className="text-cyan-300 font-mono">key % 16</code> for student batch IDs{" "}
                      <code className="text-cyan-300 font-mono">1008, 1024, 1040, 1056</code>, and every single one
                      collided in bucket 0! Even worse, when I passed <code className="text-amber-300 font-mono">-17</code>,
                      my C program crashed!"
                    </em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                    <em>
                      "Two classic traps in one minute, Swadeep! First,{" "}
                      <code className="text-amber-300 font-mono">key % 16</code> is just{" "}
                      <code className="text-amber-300 font-mono">key &amp; 15</code> — it throws away all upper bits. For
                      the Division Method, choose a <strong className="text-emerald-300">prime M</strong> like{" "}
                      <code className="text-emerald-300 font-mono">17</code>. Second, in C,{" "}
                      <code className="text-amber-300 font-mono">-17 % 11</code> evaluates to{" "}
                      <code className="text-amber-300 font-mono">-6</code>, so{" "}
                      <code className="text-amber-300 font-mono">buckets[-6]</code> reads out of bounds! Always normalize
                      with <code className="text-cyan-300 font-mono">((key % m) + m) % m</code>."
                    </em>
                  </p>
                  <p>
                    <strong className="text-sky-400">Tuhina:</strong>{" "}
                    <em>
                      "What if my table size MUST be a power of 2 like <code className="text-sky-300 font-mono">M = 16</code> or{" "}
                      <code className="text-sky-300 font-mono">64</code> for fast bitmasking? Does Knuth's Multiplication
                      Method save us?"
                    </em>
                  </p>
                  <p>
                    <strong className="text-cyan-300">Sukanta Sir:</strong>{" "}
                    <em>
                      "Yes! Multiplying by the golden ratio conjugate{" "}
                      <code className="text-emerald-300 font-mono">A ≈ 0.6180339887</code> mixes every bit of{" "}
                      <code className="text-cyan-300 font-mono">k</code> into the fractional part before scaling by{" "}
                      <code className="text-cyan-300 font-mono">M</code>. In 32-bit C,{" "}
                      <code className="text-emerald-300 font-mono">(k * 2654435769u) &gt;&gt; (32 - p)</code> needs zero
                      floating-point math and zero division instructions!"
                    </em>
                  </p>
                  <p>
                    <strong className="text-amber-400">Abhronila:</strong>{" "}
                    <em>
                      "And for names like <code className="text-cyan-300 font-mono">"cat"</code> vs{" "}
                      <code className="text-cyan-300 font-mono">"act"</code>, summing ASCII codes gives{" "}
                      <code className="text-amber-300 font-mono">312</code> for both. Why does DJB2 start at{" "}
                      <code className="text-emerald-300 font-mono">5381</code> and multiply by{" "}
                      <code className="text-emerald-300 font-mono">33</code>?"
                    </em>
                  </p>
                  <p>
                    <strong className="text-indigo-300">Debangshu:</strong>{" "}
                    <em>
                      "Because <code className="text-cyan-300 font-mono">hash * 33 + c</code> is{" "}
                      <code className="text-cyan-300 font-mono">((hash &lt;&lt; 5) + hash) + c</code> — one bit-shift and
                      two adds! Earlier letters get multiplied by higher powers of 33, so{" "}
                      <code className="text-emerald-300 font-mono">"cat"</code> and{" "}
                      <code className="text-emerald-300 font-mono">"act"</code> land in completely different buckets. Just
                      remember to cast each byte to <code className="text-amber-300 font-mono">(unsigned char)</code> and
                      store <code className="text-amber-300 font-mono">hash</code> in{" "}
                      <code className="text-amber-300 font-mono">uint32_t</code> so overflow wraps safely!"
                    </em>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE HASH FUNCTION EXPLORER */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            {/* Explorer Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🔬</span> Interactive Hash Function Explorer
                </h2>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  Type any string or integer, pick table size M, and trace Division, Knuth Multiplication &amp; DJB2 live
                </p>
              </div>
              <div className={`px-3 py-1.5 rounded-lg border text-xs font-mono ${tableKind.badgeClass}`}>
                M = {tableSize} · {tableKind.label}
              </div>
            </div>

            {/* Input Key & Table Size Controls */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Key Input Column */}
              <div className="lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="hash-key-input" className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                    1. Key Input (String or Integer)
                  </label>
                  <span className="text-[11px] font-mono text-slate-400">
                    {keyInfo.derivationLabel}
                  </span>
                </div>

                <input
                  id="hash-key-input"
                  type="text"
                  value={inputKey}
                  maxLength={32}
                  onChange={(e) => setInputKey(e.target.value)}
                  placeholder="Type e.g. Swadeep, 1040, -17, cat..."
                  className="w-full bg-slate-900 border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-2.5 text-base font-mono text-cyan-200 focus:outline-none transition-colors"
                />

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] text-slate-400 font-mono">Quick Presets:</span>
                  {PRESET_KEYS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setInputKey(preset.label)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono border transition-all ${
                        inputKey === preset.label
                          ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                          : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600"
                      }`}
                    >
                      {preset.label}{" "}
                      <span className="text-[10px] text-slate-500">({preset.tag})</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Table Size M & Constant A Column */}
              <div className="lg:col-span-5 bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <label htmlFor="table-size-slider" className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                    2. Table Size M = {tableSize}
                  </label>
                  <button
                    type="button"
                    onClick={() => setUseGoldenRatio((v) => !v)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-all ${
                      useGoldenRatio
                        ? "bg-emerald-950/70 border-emerald-500/50 text-emerald-300"
                        : "bg-amber-950/70 border-amber-500/50 text-amber-300"
                    }`}
                  >
                    A = {useGoldenRatio ? "0.618034 (Golden)" : "0.500000 (Weak)"}
                  </button>
                </div>

                <input
                  id="table-size-slider"
                  type="range"
                  min={2}
                  max={64}
                  value={tableSize}
                  onChange={(e) => setTableSize(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />

                <div className="flex flex-wrap gap-1.5">
                  {PRESET_M.map((m) => (
                    <button
                      key={m.value}
                      type="button"
                      onClick={() => setTableSize(m.value)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono border transition-all ${
                        tableSize === m.value
                          ? "bg-sky-500/20 border-sky-400 text-sky-200"
                          : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600"
                      }`}
                    >
                      M={m.value} <span className="text-[10px] text-slate-500">({m.note})</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 3-Method Live Comparison Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Card A: Division Method */}
              <div className="bg-slate-950/90 border border-cyan-500/30 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-cyan-300">Division Method</h3>
                  <span className="px-2 py-0.5 rounded bg-cyan-950 border border-cyan-700/60 text-cyan-200 font-mono text-xs font-bold">
                    Bucket [{divisionCalc.safeBucket}]
                  </span>
                </div>
                <div className="text-xs font-mono text-slate-300 bg-slate-900/90 rounded-lg p-3 space-y-1 border border-slate-800">
                  <div>h(k) = ((k % M) + M) % M</div>
                  <div className="text-slate-400">
                    k = {divisionCalc.k}, M = {tableSize}
                  </div>
                  <div>
                    quotient = {divisionCalc.quotient}, raw C rem ={" "}
                    <span className={divisionCalc.hadNegativeTrap ? "text-amber-300 font-bold" : "text-cyan-300"}>
                      {divisionCalc.rawCMod}
                    </span>
                  </div>
                  <div className="text-cyan-300 font-semibold">
                    Normalized Bucket = {divisionCalc.safeBucket}
                  </div>
                </div>
                {divisionCalc.hadNegativeTrap ? (
                  <p className="text-[11px] text-amber-300 leading-snug">
                    Negative key trap caught! Raw C remainder is {divisionCalc.rawCMod}; adding M wraps safely to{" "}
                    {divisionCalc.safeBucket}.
                  </p>
                ) : (
                  <p className="text-[11px] text-slate-400 leading-snug">
                    {getPowerOfTwoExponent(tableSize) !== null
                      ? `Warning: M=${tableSize} is 2^${getPowerOfTwoExponent(tableSize)}, so only the bottom ${getPowerOfTwoExponent(tableSize)} bits of k affect the bucket.`
                      : isPrimeNumber(tableSize)
                      ? `M=${tableSize} is prime: all bits of k contribute to the remainder.`
                      : `M=${tableSize} is composite: keys sharing factors with ${tableSize} may cluster.`}
                  </p>
                )}
              </div>

              {/* Card B: Knuth Multiplication Method */}
              <div className="bg-slate-950/90 border border-emerald-500/30 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-emerald-300">Knuth Multiplication</h3>
                  <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-700/60 text-emerald-200 font-mono text-xs font-bold">
                    Bucket [{multCalc.bucket}]
                  </span>
                </div>
                <div className="text-xs font-mono text-slate-300 bg-slate-900/90 rounded-lg p-3 space-y-1 border border-slate-800">
                  <div>h(k) = floor(M * ((|k| * A) mod 1))</div>
                  <div className="text-slate-400">
                    |k| * A = {multCalc.product.toFixed(6)}
                  </div>
                  <div>frac = {multCalc.frac.toFixed(6)}</div>
                  <div>
                    M * frac = {multCalc.scaled.toFixed(4)} →{" "}
                    <span className="text-emerald-300 font-semibold">Bucket {multCalc.bucket}</span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 leading-snug">
                  {multCalc.pow2Exp !== null
                    ? `Bit-shift fast path (M=2^${multCalc.pow2Exp}): (|k| * 2654435769u) >> ${32 - multCalc.pow2Exp} = ${multCalc.fixedBucket}.`
                    : `Works for any M without needing M to be prime! Toggle A to 0.500000 to see clustering.`}
                </p>
              </div>

              {/* Card C: DJB2 String Hash */}
              <div className="bg-slate-950/90 border border-amber-500/30 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-amber-300">DJB2 String Hash</h3>
                  <span className="px-2 py-0.5 rounded bg-amber-950 border border-amber-700/60 text-amber-200 font-mono text-xs font-bold">
                    Bucket [{djb2Result.finalBucket}]
                  </span>
                </div>
                <div className="text-xs font-mono text-slate-300 bg-slate-900/90 rounded-lg p-3 space-y-1 border border-slate-800">
                  <div>hash = 5381; hash = (hash &lt;&lt; 5) + hash + c</div>
                  <div className="text-slate-400">
                    Bytes processed: {djb2Result.steps.length - 1} (uint32 wrap)
                  </div>
                  <div>
                    32-bit Hash ={" "}
                    <span className="text-amber-300 font-semibold">{djb2Result.finalHash}</span>
                  </div>
                  <div>
                    Hex = 0x{djb2Result.finalHash.toString(16).toUpperCase().padStart(8, "0")} → Bucket{" "}
                    <span className="text-amber-300 font-semibold">{djb2Result.finalBucket}</span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 leading-snug">
                  Order-sensitive: swapping two characters (e.g. &quot;cat&quot; vs &quot;act&quot;) alters intermediate *33 weights.
                </p>
              </div>
            </div>

            {/* Step-by-Step DJB2 Character Arithmetic Lab */}
            <div className="bg-slate-950/85 border border-slate-800 rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-amber-300 flex items-center gap-2">
                    <span>🧮</span> Step-by-Step DJB2 Character Arithmetic
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">
                    Click any character cell or step through the uint32_t accumulator pipeline
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setActiveStepIdx((s) => Math.max(0, s - 1));
                    }}
                    disabled={activeStepIdx === 0}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-40 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors"
                  >
                    ◀ Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setActiveStepIdx((s) => Math.min(djb2Result.steps.length - 1, s + 1));
                    }}
                    disabled={activeStepIdx >= djb2Result.steps.length - 1}
                    className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-slate-950 text-xs font-bold transition-colors"
                  >
                    Next Char ▶
                  </button>
                  <button
                    type="button"
                    onClick={
                      isAutoPlaying
                        ? () => setIsAutoPlaying(false)
                        : handleStartAutoPlay
                    }
                    className="px-3 py-1.5 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/50 text-cyan-300 text-xs font-semibold transition-colors"
                  >
                    {isAutoPlaying ? "⏸ Pause" : "▶ Auto-Trace"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setActiveStepIdx(djb2Result.steps.length - 1);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    Final
                  </button>
                </div>
              </div>

              {/* Character Tape */}
              <div className="flex flex-wrap items-center gap-2">
                {djb2Result.steps.map((step, idx) => {
                  const isActive = idx === activeStepIdx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setIsAutoPlaying(false);
                        setActiveStepIdx(idx);
                      }}
                      className={`flex flex-col items-center px-3 py-2 rounded-xl border font-mono transition-all ${
                        isActive
                          ? "bg-amber-950/70 border-amber-400 text-amber-200 shadow-lg shadow-amber-950/50 scale-105"
                          : idx < activeStepIdx
                          ? "bg-slate-900 border-slate-700 text-slate-300"
                          : "bg-slate-950 border-slate-800 text-slate-500"
                      }`}
                    >
                      <span className="text-[10px] text-slate-400">
                        {idx === 0 ? "Seed" : `i=${idx - 1}`}
                      </span>
                      <span className="text-sm font-bold">
                        {idx === 0 ? "5381" : `'${step.charLabel}'`}
                      </span>
                      <span className="text-[10px] text-cyan-400">
                        {idx === 0 ? "0x1505" : `${step.byteVal}`}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Step Arithmetic Breakdown */}
              {activeStep && (
                <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-2">
                  {activeStep.index === 0 ? (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-amber-300 font-bold">
                        Step 0 (Initialization): hash = 5381u (0x00001505)
                      </span>
                      <span className="text-slate-400">
                        Empty string bucket = 5381 % {tableSize} = {activeStep.bucket}
                      </span>
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                        <span className="text-amber-300 font-bold">
                          Step {activeStep.index}: Char &apos;{activeStep.charLabel}&apos; · ASCII {activeStep.byteVal} ({activeStep.hexByte}) · Bin {activeStep.binByte}
                        </span>
                        <span className="text-cyan-300">
                          Running Bucket: {activeStep.nextHash} % {tableSize} = <strong>{activeStep.bucket}</strong>
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
                        <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
                          <div className="text-[10px] text-slate-400">1. Left Shift (hash &lt;&lt; 5)</div>
                          <div className="text-sky-300 font-bold mt-0.5">
                            {activeStep.prevHash} * 32 = {activeStep.shifted}
                          </div>
                        </div>
                        <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
                          <div className="text-[10px] text-slate-400">2. Add Prev (+ hash)</div>
                          <div className="text-cyan-300 font-bold mt-0.5">
                            *33 = {activeStep.mult33}
                          </div>
                        </div>
                        <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
                          <div className="text-[10px] text-slate-400">3. Add Byte (+ {activeStep.byteVal})</div>
                          <div className="text-amber-300 font-bold mt-0.5">
                            {activeStep.nextHash}
                          </div>
                        </div>
                        <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
                          <div className="text-[10px] text-slate-400">4. 32-bit Hex State</div>
                          <div className="text-emerald-300 font-bold mt-0.5">
                            0x{activeStep.nextHash.toString(16).toUpperCase().padStart(8, "0")}
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Live Bucket Array Strip (0 .. M-1) */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold uppercase tracking-wider text-slate-400">
                  Target Bucket Map (0 .. {tableSize - 1}):
                </span>
                <div className="flex items-center gap-3 font-mono text-[11px]">
                  <span className="text-cyan-300">■ DIV [{divisionCalc.safeBucket}]</span>
                  <span className="text-emerald-300">■ MUL [{multCalc.bucket}]</span>
                  <span className="text-amber-300">■ DJB2 [{djb2Result.finalBucket}]</span>
                </div>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-8 md:grid-cols-12 gap-1.5 bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                {Array.from({ length: tableSize }, (_, idx) => {
                  const hasDiv = idx === divisionCalc.safeBucket;
                  const hasMul = idx === multCalc.bucket;
                  const hasDjb2 = idx === djb2Result.finalBucket;
                  const isHit = hasDiv || hasMul || hasDjb2;
                  return (
                    <div
                      key={idx}
                      className={`rounded-lg border p-1.5 text-center font-mono transition-all ${
                        isHit
                          ? "bg-slate-900 border-cyan-400/60 shadow-md"
                          : "bg-slate-950 border-slate-800/70 text-slate-500"
                      }`}
                    >
                      <div className="text-[10px] text-slate-400">[{idx}]</div>
                      <div className="flex justify-center gap-1 mt-1 min-h-[14px]">
                        {hasDiv && <span className="px-1 rounded bg-cyan-500/20 text-cyan-300 text-[9px] font-bold">D</span>}
                        {hasMul && <span className="px-1 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-bold">K</span>}
                        {hasDjb2 && <span className="px-1 rounded bg-amber-500/20 text-amber-300 text-[9px] font-bold">J</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mini Batch Collision Experiment */}
            <div className="bg-slate-950/85 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-sky-300">
                    🧪 Live Collision Stress Test at M = {tableSize}: {batchSummary.title}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Compare M = 16 (Power of 2) vs M = 17 (Prime) to see Division clustering vanish!
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setBatchMode("ints")}
                    className={`px-3 py-1 rounded-lg text-xs font-mono border ${
                      batchMode === "ints"
                        ? "bg-sky-500/20 border-sky-400 text-sky-200"
                        : "bg-slate-900 border-slate-800 text-slate-400"
                    }`}
                  >
                    Aligned IDs
                  </button>
                  <button
                    type="button"
                    onClick={() => setBatchMode("names")}
                    className={`px-3 py-1 rounded-lg text-xs font-mono border ${
                      batchMode === "names"
                        ? "bg-sky-500/20 border-sky-400 text-sky-200"
                        : "bg-slate-900 border-slate-800 text-slate-400"
                    }`}
                  >
                    Student Names
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                <div className="bg-slate-900 border border-slate-800 rounded-lg p-2.5 flex items-center justify-between">
                  <span className="text-cyan-300">Division Collisions:</span>
                  <span className={batchSummary.divCollisions > 2 ? "text-amber-300 font-bold" : "text-emerald-300 font-bold"}>
                    {batchSummary.divCollisions} / {batchSummary.rows.length}
                  </span>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-lg p-2.5 flex items-center justify-between">
                  <span className="text-emerald-300">Knuth Mult Collisions:</span>
                  <span className="text-emerald-300 font-bold">
                    {batchSummary.mulCollisions} / {batchSummary.rows.length}
                  </span>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-lg p-2.5 flex items-center justify-between">
                  <span className="text-amber-300">DJB2 Collisions:</span>
                  <span className="text-amber-300 font-bold">
                    {batchSummary.djb2Collisions} / {batchSummary.rows.length}
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <div className="flex flex-wrap gap-2 text-[11px] font-mono">
                  {batchSummary.rows.map((r) => (
                    <div
                      key={r.label}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
                    >
                      <span className="text-white font-semibold">{r.label}</span>{" "}
                      <span className="text-cyan-400">D:{r.div}</span>{" "}
                      <span className="text-emerald-400">K:{r.mul}</span>{" "}
                      <span className="text-amber-400">J:{r.djb2}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: DEEP TECHNICAL MECHANICS CARDS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>⚙️</span> Core Mechanics Under the Hood
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1 */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
                <span>1️⃣</span> Division Method (h(k) = k mod M)
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Divides integer key <code className="text-cyan-300 font-mono">k</code> by table capacity{" "}
                <code className="text-cyan-300 font-mono">M</code> and keeps the remainder. Simplicity makes it fast,
                but every common divisor between key strides and <code className="text-cyan-300 font-mono">M</code>{" "}
                causes severe bucket clustering.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
                <li>
                  Pick <strong className="text-emerald-300">prime M</strong> far from powers of 2 and 10 (e.g. 17, 31, 101, 1009).
                </li>
                <li>
                  Avoid <code className="text-amber-300 font-mono">M = 2^p</code>: <code className="font-mono">k % 16</code> ignores bits 4..31 completely!
                </li>
                <li>
                  Normalize negative C keys via <code className="text-cyan-300 font-mono">((k % M) + M) % M</code>.
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                <span>2️⃣</span> Knuth Multiplication Method
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Multiplies <code className="text-emerald-300 font-mono">k</code> by an irrational-like constant{" "}
                <code className="text-emerald-300 font-mono">A = (sqrt(5) - 1) / 2 ≈ 0.6180339887</code>, discards the
                integer part, and scales the fractional remainder by <code className="text-emerald-300 font-mono">M</code>.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
                <li>
                  Table size <code className="text-emerald-300 font-mono">M</code> can safely be{" "}
                  <strong className="text-emerald-300">2^p</strong> (ideal for dynamic array doubling).
                </li>
                <li>
                  Integer fast path: <code className="text-cyan-300 font-mono">(k * 2654435769u) &gt;&gt; (32 - p)</code>.
                </li>
                <li>
                  Zero hardware division instructions — just one unsigned multiply and one right-shift.
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-amber-400 flex items-center gap-2">
                <span>3️⃣</span> DJB2 String Hashing Algorithm
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Created by Daniel J. Bernstein, DJB2 starts at odd prime seed{" "}
                <code className="text-amber-300 font-mono">5381</code> and iteratively folds every byte via{" "}
                <code className="text-amber-300 font-mono">hash = hash * 33 + c</code>.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
                <li>
                  Bit-shift trick: <code className="text-cyan-300 font-mono">((hash &lt;&lt; 5) + hash) + c</code> computes{" "}
                  <code className="font-mono">32*hash + hash + c</code>.
                </li>
                <li>
                  Order-sensitive: earlier bytes scale by powers of 33, separating anagrams like &quot;cat&quot; and &quot;act&quot;.
                </li>
                <li>
                  Non-cryptographic: ultra-fast for symbol tables, NOT meant for passwords or adversarial inputs without salting.
                </li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-400 flex items-center gap-2">
                <span>4️⃣</span> C Memory &amp; Unsigned Arithmetic Rules
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Correct hash math in C depends on strict integer promotion rules and contiguous heap bucket allocation
                with <code className="text-sky-300 font-mono">calloc</code>.
              </p>
              <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
                <li>
                  Always use <code className="text-cyan-300 font-mono">uint32_t</code> / <code className="text-cyan-300 font-mono">uint64_t</code>: signed overflow is Undefined Behavior!
                </li>
                <li>
                  Cast <code className="text-amber-300 font-mono">(const unsigned char *)str</code> so bytes 128..255 do not sign-extend negative.
                </li>
                <li>
                  Hash string contents, never the buffer&apos;s stack/heap address <code className="font-mono">(uintptr_t)str</code>.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 5: CORNER CASES & COMPLEXITY SUMMARY */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Corner Cases Checklist */}
            <div className="lg:col-span-5 bg-slate-900/80 border border-amber-500/30 rounded-2xl p-6 space-y-3">
              <h2 className="text-lg font-bold text-amber-300 flex items-center gap-2">
                <span>⚠️</span> Corner Cases &amp; Fault Traps
              </h2>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-2.5">
                <li>
                  <strong className="text-amber-300">M == 0 (SIGFPE):</strong> Guard against{" "}
                  <code className="font-mono text-cyan-300">table_size == 0</code> before every{" "}
                  <code className="font-mono text-cyan-300">%</code> instruction.
                </li>
                <li>
                  <strong className="text-amber-300">NULL String (SIGSEGV):</strong> Return early if{" "}
                  <code className="font-mono text-cyan-300">str == NULL</code> before dereferencing{" "}
                  <code className="font-mono text-cyan-300">*p</code>.
                </li>
                <li>
                  <strong className="text-amber-300">Negative Key %:</strong> In C,{" "}
                  <code className="font-mono text-cyan-300">-17 % 11 == -6</code>; indexing{" "}
                  <code className="font-mono text-cyan-300">buckets[-6]</code> corrupts memory.
                </li>
                <li>
                  <strong className="text-amber-300">Empty String &quot;&quot;:</strong> DJB2 executes 0 iterations and
                  safely yields <code className="font-mono text-cyan-300">5381 % M</code>.
                </li>
                <li>
                  <strong className="text-amber-300">Heap Cleanup:</strong> Pair{" "}
                  <code className="font-mono text-cyan-300">calloc</code> bucket diagnostics with{" "}
                  <code className="font-mono text-cyan-300">free(ptr); ptr = NULL;</code>.
                </li>
              </ul>
            </div>

            {/* Complexity Summary Table */}
            <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h2 className="text-lg font-bold text-cyan-300 flex items-center gap-2">
                <span>📊</span> Complexity &amp; Method Comparison
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400">
                      <th className="py-2 pr-3">Method</th>
                      <th className="py-2 pr-3">Time</th>
                      <th className="py-2 pr-3">Aux Space</th>
                      <th className="py-2 pr-3">Best M</th>
                      <th className="py-2">Primary Key Type</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 text-slate-200">
                    <tr>
                      <td className="py-2.5 pr-3 text-cyan-300 font-semibold">Division (k % M)</td>
                      <td className="py-2.5 pr-3">O(1)</td>
                      <td className="py-2.5 pr-3">O(1)</td>
                      <td className="py-2.5 pr-3 text-emerald-300">Prime</td>
                      <td className="py-2.5">Fixed-width integer</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-3 text-emerald-300 font-semibold">Knuth Mult (Float)</td>
                      <td className="py-2.5 pr-3">O(1)</td>
                      <td className="py-2.5 pr-3">O(1)</td>
                      <td className="py-2.5 pr-3 text-sky-300">Any M</td>
                      <td className="py-2.5">Integer keys</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-3 text-emerald-300 font-semibold">Knuth Mult (uint32)</td>
                      <td className="py-2.5 pr-3">O(1)</td>
                      <td className="py-2.5 pr-3">O(1)</td>
                      <td className="py-2.5 pr-3 text-amber-300">2^p</td>
                      <td className="py-2.5">32-bit unsigned int</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-3 text-amber-300 font-semibold">DJB2 String Hash</td>
                      <td className="py-2.5 pr-3">O(L)</td>
                      <td className="py-2.5 pr-3">O(1)</td>
                      <td className="py-2.5 pr-3 text-emerald-300">Prime</td>
                      <td className="py-2.5">L-byte string / buffer</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-400 pt-1">
                Note: For strings of length <code className="font-mono text-cyan-300">L</code>, hashing takes{" "}
                <code className="font-mono text-cyan-300">O(L)</code> because every byte must be read at least once; for
                bounded short keys (e.g. usernames), this acts as practical <code className="font-mono text-emerald-300">O(1)</code>.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 6: RUNNABLE C CODE DEMO */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <span>🛠️</span> Runnable C Implementation: Division, Knuth &amp; DJB2
          </h2>
          <EditableCCodeBlock code={demoCode} initialCode={demoCode} title="hash_table_demo.c" />
        </section>

        {/* SECTION 7: FAQS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate questions={questions} />
        </section>

        {/* SECTION 8: PRINTABLE NOTE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic 0 Note: Hash Function Design (Division, Knuth Multiplication & DJB2)"
          />
        </section>

        {/* SECTION 9: MENTOR CARD */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <Teacher
            topicName="Hash Function Design: Division, Multiplication & DJB2"
            note="Always test your hash function with adversarial aligned inputs (multiples of 16 or 10) and negative integers before trusting a hash table in production C code."
          />
        </section>
      </div>
    </>
  );
}
