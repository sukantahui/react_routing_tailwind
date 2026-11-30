import React, { useEffect, useRef, useState } from "react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import questions from "./topic5_files/topic5_questions";
import noteText from "./topic5_files/topic5_note.txt?raw";
import demoCode from "./topic5_files/ExampleDiscussionValidParentheDemo.c?raw";

const PRESET_EXPRESSIONS = [
  { label: "{[()]}", value: "{[()]}", tag: "Valid Nested" },
  { label: "([)]", value: "([)]", tag: "Order Mismatch" },
  { label: "(((", value: "(((", tag: "Unclosed Openers" },
  { label: ")(", value: ")(", tag: "Empty Stack Closer" },
  { label: "{[]}()", value: "{[]}()", tag: "Mixed Valid" },
];

const OPENERS = new Set(["(", "[", "{"]);
const CLOSERS = new Set([")", "]", "}"]);
const MATCH_FOR_OPENER = { "(": ")", "[": "]", "{": "}" };
const EXPECTED_OPENER = { ")": "(", "]": "[", "}": "{" };

export default function Topic5() {
  const sectionRefs = useRef([]);

  // ---------------------------------------------------------------------------
  // PART 3A: Interactive Bracket Matcher Stepper State
  // ---------------------------------------------------------------------------
  const [expr, setExpr] = useState("{[()]}");
  const [customInput, setCustomInput] = useState("{[()]}");
  const [cursorIdx, setCursorIdx] = useState(0);
  const [charStack, setCharStack] = useState([]);
  const [statusKind, setStatusKind] = useState("ready"); // "ready" | "stepping" | "valid" | "invalid"
  const [stepHistory, setStepHistory] = useState([]);
  const [lastMatchPair, setLastMatchPair] = useState(null); // { open, close, ok }
  const [bracketMsg, setBracketMsg] = useState(
    "Ready: Click 'Next Character' to push openers onto the stack and pop/match closers!"
  );
  const [autoBracketPlay, setAutoBracketPlay] = useState(false);

  // ---------------------------------------------------------------------------
  // PART 3B: Interactive Call Stack & Overflow Simulator State
  // ---------------------------------------------------------------------------
  const [startN, setStartN] = useState(3);
  const [maxFrames, setMaxFrames] = useState(5);
  const [hasBaseCase, setHasBaseCase] = useState(true);
  const [callFrames, setCallFrames] = useState([]); // [{ id, funcName, arg, bytes }]
  const [callPhase, setCallPhase] = useState("idle"); // "idle" | "pushing" | "unwinding" | "done" | "overflow"
  const [nextArg, setNextArg] = useState(3);
  const [callMsg, setCallMsg] = useState(
    "Call Stack ready (limit: 5 frames, 48B per frame). Click 'Step Call Stack' to watch frames push and unwind!"
  );
  const [autoCallPlay, setAutoCallPlay] = useState(false);

  const FRAME_BYTES = 48;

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

  // Bracket Stepper Controls
  const loadBracketExpression = (nextExpr) => {
    const cleaned = nextExpr.trim();
    setAutoBracketPlay(false);
    setExpr(cleaned);
    setCustomInput(cleaned);
    setCursorIdx(0);
    setCharStack([]);
    setStepHistory([]);
    setLastMatchPair(null);
    setStatusKind("ready");
    setBracketMsg(
      cleaned.length === 0
        ? "Loaded empty string ''. Step once to verify why an empty string is vacuously VALID!"
        : `Loaded "${cleaned}" (${cleaned.length} chars). Click 'Next Character' to start scanning left-to-right.`
    );
  };

  const stepBracketMatcher = () => {
    if (statusKind === "valid" || statusKind === "invalid") {
      setAutoBracketPlay(false);
      return;
    }

    // Reached end of string -> check if stack is empty
    if (cursorIdx >= expr.length) {
      if (charStack.length === 0) {
        setStatusKind("valid");
        setLastMatchPair(null);
        setBracketMsg(
          `END OF STRING: Stack is empty (top == -1). Every opener matched in LIFO order → VALID!`
        );
      } else {
        setStatusKind("invalid");
        setLastMatchPair(null);
        setBracketMsg(
          `END OF STRING FAIL: Reached '\\0', but ${charStack.length} unclosed opener(s) [${charStack
            .map((item) => `'${item.ch}'`)
            .join(", ")}] remain on the stack → INVALID!`
        );
      }
      setAutoBracketPlay(false);
      return;
    }

    const ch = expr[cursorIdx];

    if (OPENERS.has(ch)) {
      const nextStack = [...charStack, { id: `${cursorIdx}-${ch}`, ch, srcIdx: cursorIdx }];
      setCharStack(nextStack);
      setStepHistory((prev) => [
        ...prev,
        `idx ${cursorIdx} '${ch}' → PUSH opener (stack size = ${nextStack.length})`,
      ]);
      setLastMatchPair(null);
      setCursorIdx(cursorIdx + 1);
      setStatusKind("stepping");
      setBracketMsg(
        `Index ${cursorIdx} '${ch}': Opener detected → PUSH '${ch}' onto stack. Expecting '${MATCH_FOR_OPENER[ch]}' later.`
      );
      return;
    }

    if (CLOSERS.has(ch)) {
      if (charStack.length === 0) {
        setStepHistory((prev) => [
          ...prev,
          `idx ${cursorIdx} '${ch}' → FAIL: Stack is EMPTY!`,
        ]);
        setLastMatchPair({ open: "EMPTY", close: ch, ok: false });
        setStatusKind("invalid");
        setAutoBracketPlay(false);
        setBracketMsg(
          `MISMATCH at index ${cursorIdx} ('${ch}'): Closer found while stack is EMPTY! No '${EXPECTED_OPENER[ch]}' was ever opened before it → INVALID!`
        );
        return;
      }

      const topItem = charStack[charStack.length - 1];
      const expectedClose = MATCH_FOR_OPENER[topItem.ch];

      if (expectedClose !== ch) {
        setStepHistory((prev) => [
          ...prev,
          `idx ${cursorIdx} '${ch}' → FAIL: Top is '${topItem.ch}', expected '${expectedClose}'`,
        ]);
        setLastMatchPair({ open: topItem.ch, close: ch, ok: false });
        setStatusKind("invalid");
        setAutoBracketPlay(false);
        setBracketMsg(
          `MISMATCH at index ${cursorIdx} ('${ch}'): Top of stack is '${topItem.ch}' (from index ${topItem.srcIdx}), which requires '${expectedClose}', NOT '${ch}' → INVALID!`
        );
        return;
      }

      const nextStack = charStack.slice(0, -1);
      setCharStack(nextStack);
      setStepHistory((prev) => [
        ...prev,
        `idx ${cursorIdx} '${ch}' → POP '${topItem.ch}' (matched!)`,
      ]);
      setLastMatchPair({ open: topItem.ch, close: ch, ok: true });
      setCursorIdx(cursorIdx + 1);
      setStatusKind("stepping");
      setBracketMsg(
        `Index ${cursorIdx} '${ch}': Matches stack top '${topItem.ch}'! POPPED '${topItem.ch}' cleanly.`
      );
      return;
    }

    // Non-bracket character (e.g., variable, space, operator)
    setStepHistory((prev) => [
      ...prev,
      `idx ${cursorIdx} '${ch}' → SKIP non-bracket character`,
    ]);
    setLastMatchPair(null);
    setCursorIdx(cursorIdx + 1);
    setStatusKind("stepping");
    setBracketMsg(
      `Index ${cursorIdx} '${ch}': Not a bracket delimiter → skipped without touching the stack.`
    );
  };

  useEffect(() => {
    if (!autoBracketPlay) return;
    if (statusKind === "valid" || statusKind === "invalid") {
      setAutoBracketPlay(false);
      return;
    }
    const timer = setTimeout(() => {
      stepBracketMatcher();
    }, 750);
    return () => clearTimeout(timer);
  });

  // Call Stack Simulator Controls
  const resetCallSim = (nextN = startN, nextMax = maxFrames, nextBase = hasBaseCase) => {
    setAutoCallPlay(false);
    setCallFrames([]);
    setCallPhase("idle");
    setNextArg(nextN);
    setCallMsg(
      `Reset: recurse(${nextN}) ready | Stack Limit = ${nextMax} frames (${nextMax * FRAME_BYTES}B) | Base Case = ${
        nextBase ? "ON (stops at n <= 0)" : "MISSING (infinite)"
      }.`
    );
  };

  const stepCallSim = () => {
    if (callPhase === "done" || callPhase === "overflow") {
      setAutoCallPlay(false);
      return;
    }

    if (callPhase === "idle" || callPhase === "pushing") {
      if (callFrames.length >= maxFrames) {
        setCallPhase("overflow");
        setAutoCallPlay(false);
        setCallMsg(
          `STACK OVERFLOW! Attempted to push recurse(${nextArg}), but all ${maxFrames} frames (${
            maxFrames * FRAME_BYTES
          }B) are full. In real C, RSP hits the OS Guard Page → SIGSEGV!`
        );
        return;
      }

      const newFrame = {
        id: `${callFrames.length}-${nextArg}`,
        funcName: "recurse",
        arg: nextArg,
        bytes: FRAME_BYTES,
      };
      const updated = [...callFrames, newFrame];
      setCallFrames(updated);

      if (hasBaseCase && nextArg <= 0) {
        setCallPhase("unwinding");
        setCallMsg(
          `PUSH Frame #${updated.length}: recurse(0) hits BASE CASE (n <= 0)! Stopping deeper calls — next step begins LIFO unwinding.`
        );
      } else {
        setCallPhase("pushing");
        setNextArg(nextArg - 1);
        setCallMsg(
          `PUSH Frame #${updated.length}: recurse(${newFrame.arg}) allocated ${FRAME_BYTES}B (Total: ${
            updated.length * FRAME_BYTES
          }B / ${maxFrames * FRAME_BYTES}B). Calling recurse(${newFrame.arg - 1})...`
        );
      }
      return;
    }

    if (callPhase === "unwinding") {
      if (callFrames.length === 0) {
        setCallPhase("done");
        setAutoCallPlay(false);
        setCallMsg("CLEAN RETURN: All frames unwound back to main(). Zero leaked stack bytes!");
        return;
      }
      const popped = callFrames[callFrames.length - 1];
      const remaining = callFrames.slice(0, -1);
      setCallFrames(remaining);
      if (remaining.length === 0) {
        setCallPhase("done");
        setAutoCallPlay(false);
        setCallMsg(
          `POP Frame #1: recurse(${popped.arg}) returned → Stack empty (0B). Execution safely resumes in main()!`
        );
      } else {
        setCallMsg(
          `POP Frame #${callFrames.length}: recurse(${popped.arg}) returned → Freed ${FRAME_BYTES}B (Remaining: ${
            remaining.length * FRAME_BYTES
          }B).`
        );
      }
    }
  };

  useEffect(() => {
    if (!autoCallPlay) return;
    if (callPhase === "done" || callPhase === "overflow") {
      setAutoCallPlay(false);
      return;
    }
    const timer = setTimeout(() => {
      stepCallSim();
    }, 750);
    return () => clearTimeout(timer);
  });

  const usedBytes = callFrames.length * FRAME_BYTES;
  const limitBytes = maxFrames * FRAME_BYTES;
  const fillPct = Math.min(100, Math.round((callFrames.length / maxFrames) * 100));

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
            <span>⚡</span>
            <span>DSA Module 001_003 · Topic 5</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-300 tracking-tight leading-tight">
            Example &amp; Discussion: Valid Parentheses Verification &amp; Call Stack Overflow Simulation in C
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
            See why LIFO stacks power compiler syntax checkers and how C&apos;s own hardware Call Stack behaves when recursion unwinds cleanly vs when it crashes into a Stack Overflow.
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
                🪆
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                  Teacher&apos;s Desk: Russian Nesting Dolls &amp; Cafeteria Trays
                </h2>
                <p className="text-xs text-slate-400 font-mono">
                  Plain-English Intuition &amp; Barrackpore Lab Discussion
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-cyan-400 font-bold">1. Last Opened, First Closed</div>
                <p className="leading-relaxed">
                  Imagine opening a large wooden box <code className="text-amber-300 font-mono">&#123;</code>, then a medium box <code className="text-sky-300 font-mono">[</code>, then a tiny box <code className="text-emerald-300 font-mono">(</code> inside. You cannot snap the big outer lid shut until the tiny inner box <code className="text-emerald-300 font-mono">)</code> is closed first!
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-sky-400 font-bold">2. Why a Counter Fails on {`"([)]"`}</div>
                <p className="leading-relaxed">
                  In <code className="text-rose-300 font-mono">{`"([)]"`}</code>, there is one <code className="font-mono">(</code>, one <code className="font-mono">)</code>, one <code className="font-mono">[</code>, and one <code className="font-mono">]</code>. Counts are equal—yet it is invalid! A stack remembers <em>which</em> opener came most recently.
                </p>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="text-emerald-400 font-bold">3. C&apos;s Own Call Stack</div>
                <p className="leading-relaxed">
                  Every time a C function calls another (or itself), the CPU pushes a <strong>Stack Frame</strong> onto a fixed-size memory zone. Without a reachable base case, frames slam into the OS Guard Page and crash with <code className="text-rose-300 font-mono">SIGSEGV</code>.
                </p>
              </div>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3">
              <h3 className="text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base">
                <span>💬</span> Barrackpore Lab Classroom Discussion
              </h3>
              <div className="space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300">
                <p>
                  <strong className="text-emerald-400">Swadeep:</strong> <em>&ldquo;Sir, for checking brackets, why don&apos;t we just keep three counters: <code className="text-cyan-300 font-mono">round</code>, <code className="text-cyan-300 font-mono">square</code>, and <code className="text-cyan-300 font-mono">curly</code>?&rdquo;</em>
                </p>
                <p>
                  <strong className="text-cyan-300">Sukanta Sir:</strong> <em>&ldquo;Great question, Swadeep! Test your three-counter idea on <code className="text-rose-300 font-mono">{`"([)]"`}</code>. Both counters end at zero, right? Yet in C or math, closing <code className="font-mono">)</code> before closing the inner <code className="font-mono">[</code> is a syntax error. Only a LIFO stack catches that order!&rdquo;</em>
                </p>
                <p>
                  <strong className="text-amber-300">Tuhina:</strong> <em>&ldquo;And what about <code className="text-rose-300 font-mono">{`")("`}</code> or <code className="text-rose-300 font-mono">{`"((("`}</code>? In <code className="font-mono">{`")("`}</code>, we hit a closer while the stack is empty. In <code className="font-mono">{`"((("`}</code>, the loop finishes cleanly, so we must check <code className="text-emerald-300 font-mono">isEmpty()</code> at the very end!&rdquo;</em>
                </p>
                <p>
                  <strong className="text-sky-300">Abhronila:</strong> <em>&ldquo;Wait—isn&apos;t that exactly how C tracks nested function calls too? If <code className="font-mono">main()</code> opens <code className="font-mono">f1()</code> and <code className="font-mono">f1()</code> opens <code className="font-mono">f2()</code>, <code className="font-mono">f2()</code> must finish and pop before <code className="font-mono">f1()</code>!&rdquo;</em>
                </p>
                <p>
                  <strong className="text-purple-300">Debangshu:</strong> <em>&ldquo;Exactly! And if <code className="font-mono">recurse()</code> keeps pushing frames without hitting a base case, it overflows the thread stack. That&apos;s why our C demo models a bounded <code className="text-cyan-300 font-mono">CallStackSim</code> struct—to watch the overflow happen safely without crashing the lab PC!&rdquo;</em>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3A: INTERACTIVE BRACKET MATCHER STEPPER */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2">
                  <span>🧩</span> Interactive Bracket Matcher Stepper
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Pick a preset like <code className="text-emerald-300 font-mono">{`"{[()]}"`}</code>, <code className="text-rose-300 font-mono">{`"([)]"`}</code>, or <code className="text-amber-300 font-mono">{`"((("`}</code> (or type your own) and step character-by-character!
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-400">
                  Index: <strong className="text-white">{Math.min(cursorIdx, expr.length)} / {expr.length}</strong>
                </span>
                <span
                  className={`px-3 py-1.5 rounded-lg border font-bold ${
                    statusKind === "valid"
                      ? "bg-emerald-950/80 border-emerald-500 text-emerald-300"
                      : statusKind === "invalid"
                      ? "bg-rose-950/80 border-rose-500 text-rose-300"
                      : "bg-slate-950 border-slate-800 text-sky-300"
                  }`}
                >
                  {statusKind === "valid"
                    ? "VALID ✓"
                    : statusKind === "invalid"
                    ? "INVALID ✗"
                    : statusKind === "stepping"
                    ? "SCANNING..."
                    : "READY"}
                </span>
              </div>
            </div>

            {/* Preset Buttons & Custom Expression Input */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-slate-400 mr-1">Presets:</span>
              {PRESET_EXPRESSIONS.map((preset) => (
                <button
                  key={preset.value}
                  onClick={() => loadBracketExpression(preset.value)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono border transition ${
                    expr === preset.value
                      ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                      : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
                  }`}
                >
                  <span>{preset.label}</span>
                  <span className="ml-1.5 text-[10px] text-slate-400">({preset.tag})</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder="Type expression e.g. {[a+(b)]}"
                maxLength={24}
                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-60"
              />
              <button
                onClick={() => loadBracketExpression(customInput)}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-xs sm:text-sm transition"
              >
                Load String
              </button>
              <button
                onClick={stepBracketMatcher}
                disabled={statusKind === "valid" || statusKind === "invalid"}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition"
              >
                ⏭️ Next Character
              </button>
              <button
                onClick={() => setAutoBracketPlay((prev) => !prev)}
                disabled={statusKind === "valid" || statusKind === "invalid"}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition"
              >
                {autoBracketPlay ? "⏸ Pause" : "▶ Auto-Step"}
              </button>
              <button
                onClick={() => loadBracketExpression(expr)}
                className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm border border-slate-800 transition"
              >
                Reset
              </button>
            </div>

            {/* Tape + Stack Side-by-Side Visualizer */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left: Character Tape & Trace Log */}
              <div className="lg:col-span-7 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Input String Tape (Left → Right)
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">
                    {cursorIdx >= expr.length ? "At '\\0' (End)" : `Next char: '${expr[cursorIdx]}'`}
                  </span>
                </div>

                {expr.length === 0 ? (
                  <div className="py-6 text-center text-xs font-mono text-slate-400 border border-dashed border-slate-800 rounded-xl">
                    &quot;&quot; (Empty string — 0 characters, immediately hits &apos;\0&apos;)
                  </div>
                ) : (
                  <div className="flex flex-wrap items-start gap-2">
                    {expr.split("").map((ch, idx) => {
                      const isCurrent = idx === cursorIdx && statusKind !== "valid" && statusKind !== "invalid";
                      const isFailedAt = statusKind === "invalid" && idx === cursorIdx;
                      const isDone = idx < cursorIdx;

                      return (
                        <div key={`${idx}-${ch}`} className="flex flex-col items-center gap-1">
                          <span className="text-[10px] font-mono text-slate-500">{idx}</span>
                          <div
                            className={`w-10 h-11 rounded-xl border flex items-center justify-center font-mono text-lg font-bold transition-all duration-300 ${
                              isFailedAt
                                ? "bg-rose-950/80 border-rose-400 text-rose-200 scale-110 shadow-lg shadow-rose-950/80"
                                : isCurrent
                                ? "bg-cyan-950/80 border-cyan-400 text-cyan-200 scale-110 shadow-lg shadow-cyan-950/80"
                                : isDone
                                ? "bg-emerald-950/30 border-emerald-700/60 text-emerald-300"
                                : "bg-slate-900 border-slate-700 text-slate-300"
                            }`}
                          >
                            {ch}
                          </div>
                          <span className="h-4 text-[10px] font-mono font-bold">
                            {isFailedAt ? (
                              <span className="text-rose-400">✗ ERR</span>
                            ) : isCurrent ? (
                              <span className="text-cyan-400">▲ ptr</span>
                            ) : null}
                          </span>
                        </div>
                      );
                    })}

                    {/* Null Terminator tile */}
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-[10px] font-mono text-slate-600">{expr.length}</span>
                      <div
                        className={`w-10 h-11 rounded-xl border flex items-center justify-center font-mono text-xs font-bold ${
                          cursorIdx >= expr.length
                            ? statusKind === "valid"
                              ? "bg-emerald-950/70 border-emerald-400 text-emerald-200"
                              : statusKind === "invalid"
                              ? "bg-rose-950/70 border-rose-400 text-rose-200"
                              : "bg-amber-950/60 border-amber-400 text-amber-200"
                            : "bg-slate-900/60 border-slate-800 text-slate-500"
                        }`}
                      >
                        \0
                      </div>
                      <span className="h-4 text-[10px] font-mono font-bold text-amber-400">
                        {cursorIdx >= expr.length && statusKind === "stepping" ? "▲ end" : ""}
                      </span>
                    </div>
                  </div>
                )}

                {/* Pair Check Comparison Pill */}
                {lastMatchPair && (
                  <div
                    className={`p-3 rounded-xl border font-mono text-xs flex items-center justify-between ${
                      lastMatchPair.ok
                        ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-300"
                        : "bg-rose-950/50 border-rose-500/50 text-rose-300"
                    }`}
                  >
                    <span>
                      Popped Top: <strong>{lastMatchPair.open}</strong> &nbsp;vs&nbsp; Current Closer:{" "}
                      <strong>&apos;{lastMatchPair.close}&apos;</strong>
                    </span>
                    <span className="font-bold">
                      {lastMatchPair.ok ? "MATCHED ✓" : "MISMATCH ✗"}
                    </span>
                  </div>
                )}

                {/* Trace History */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                    Step-by-Step Trace Log
                  </div>
                  <div className="max-h-36 overflow-y-auto bg-slate-900/70 border border-slate-800 rounded-xl p-3 space-y-1 font-mono text-xs">
                    {stepHistory.length === 0 ? (
                      <div className="text-slate-500">No steps executed yet...</div>
                    ) : (
                      stepHistory.map((line, i) => (
                        <div
                          key={i}
                          className={
                            line.includes("FAIL")
                              ? "text-rose-300"
                              : line.includes("matched")
                              ? "text-emerald-300"
                              : "text-cyan-200"
                          }
                        >
                          {line}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Right: Vertical LIFO CharStack */}
              <div className="lg:col-span-5 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    CharStack (LIFO Buffer)
                  </span>
                  <span className="text-xs font-mono text-amber-300">
                    top = {charStack.length - 1}
                  </span>
                </div>

                <div className="flex-1 min-h-[200px] flex flex-col-reverse justify-start gap-2 p-4 rounded-xl bg-slate-900/70 border-2 border-dashed border-slate-700/80">
                  {charStack.length === 0 ? (
                    <div className="my-auto text-center font-mono text-xs text-slate-500">
                      [ STACK EMPTY · top == -1 ]
                    </div>
                  ) : (
                    charStack.map((item, idx) => {
                      const isTop = idx === charStack.length - 1;
                      return (
                        <div
                          key={item.id}
                          className={`flex items-center justify-between px-4 py-2.5 rounded-xl border font-mono transition-all duration-300 ${
                            isTop
                              ? "bg-cyan-950/70 border-cyan-400 text-cyan-200 shadow-md shadow-cyan-950/70"
                              : "bg-slate-950 border-slate-700 text-slate-300"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] text-slate-500">slot[{idx}]</span>
                            <span className="text-lg font-bold">&apos;{item.ch}&apos;</span>
                            <span className="text-[11px] text-slate-400">
                              (from idx {item.srcIdx})
                            </span>
                          </div>
                          {isTop && (
                            <span className="px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-[10px] font-bold">
                              ← TOP
                            </span>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="text-[11px] font-mono text-slate-400 flex items-center justify-between">
                  <span>Push on: ( [ &#123;</span>
                  <span>Pop &amp; match on: ) ] &#125;</span>
                </div>
              </div>
            </div>

            {/* Narration Bar */}
            <div
              className={`rounded-xl p-3.5 font-mono text-xs flex items-start gap-2.5 border ${
                statusKind === "valid"
                  ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-200"
                  : statusKind === "invalid"
                  ? "bg-rose-950/40 border-rose-500/40 text-rose-200"
                  : "bg-slate-950 border-slate-800 text-cyan-300"
              }`}
            >
              <span>{statusKind === "valid" ? "✅" : statusKind === "invalid" ? "⚠️" : "💡"}</span>
              <span className="leading-relaxed">{bracketMsg}</span>
            </div>
          </div>
        </section>

        {/* SECTION 3B: INTERACTIVE CALL STACK OVERFLOW SIMULATOR */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <div className="bg-slate-900/90 border border-sky-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-sky-300 flex items-center gap-2">
                  <span>🧱</span> C Call Stack &amp; Stack Overflow Simulator
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Compare a valid base-case recursion (clean LIFO unwind) vs missing base case (hits OS Guard Page).
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-sky-300">
                  Frames: <strong className="text-white">{callFrames.length} / {maxFrames}</strong>
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-amber-300">
                  RAM: <strong className="text-white">{usedBytes}B / {limitBytes}B</strong>
                </span>
              </div>
            </div>

            {/* Simulator Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-xl p-1">
                <button
                  onClick={() => {
                    setHasBaseCase(true);
                    resetCallSim(startN, maxFrames, true);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition ${
                    hasBaseCase
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/50"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Base Case: ON (n &lt;= 0)
                </button>
                <button
                  onClick={() => {
                    setHasBaseCase(false);
                    resetCallSim(startN, maxFrames, false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition ${
                    !hasBaseCase
                      ? "bg-rose-500/20 text-rose-300 border border-rose-500/50"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Base Case: MISSING
                </button>
              </div>

              <label className="flex items-center gap-2 text-xs font-mono text-slate-300 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2">
                <span>startN:</span>
                <select
                  value={startN}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    setStartN(val);
                    resetCallSim(val, maxFrames, hasBaseCase);
                  }}
                  className="bg-slate-900 text-cyan-300 rounded px-1.5 py-0.5 focus:outline-none"
                >
                  {[2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex items-center gap-2 text-xs font-mono text-slate-300 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2">
                <span>Stack Limit:</span>
                <select
                  value={maxFrames}
                  onChange={(e) => {
                    const lim = parseInt(e.target.value, 10);
                    setMaxFrames(lim);
                    resetCallSim(startN, lim, hasBaseCase);
                  }}
                  className="bg-slate-900 text-amber-300 rounded px-1.5 py-0.5 focus:outline-none"
                >
                  {[4, 5, 6].map((lim) => (
                    <option key={lim} value={lim}>
                      {lim} frames ({lim * FRAME_BYTES}B)
                    </option>
                  ))}
                </select>
              </label>

              <button
                onClick={stepCallSim}
                disabled={callPhase === "done" || callPhase === "overflow"}
                className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition"
              >
                ⏭️ Step Call Stack
              </button>
              <button
                onClick={() => setAutoCallPlay((prev) => !prev)}
                disabled={callPhase === "done" || callPhase === "overflow"}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition"
              >
                {autoCallPlay ? "⏸ Pause" : "▶ Auto-Run"}
              </button>
              <button
                onClick={() => resetCallSim(startN, maxFrames, hasBaseCase)}
                className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs sm:text-sm border border-slate-800 transition"
              >
                Reset
              </button>
            </div>

            {/* Stack Meter & Frame Column */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              <div className="md:col-span-5 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                    Simulated C Code
                  </div>
                  <pre className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed">
{`void recurse(int n) {
  int localBuf[8]; // ~48B frame${
    hasBaseCase
      ? `\n  if (n <= 0) return; // Base case`
      : `\n  // BUG: No base case!`
  }
  recurse(n - 1);
}`}
                  </pre>
                </div>

                {/* Stack Usage Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">Stack Capacity Used</span>
                    <span
                      className={
                        callPhase === "overflow"
                          ? "text-rose-400 font-bold"
                          : fillPct >= 80
                          ? "text-amber-300 font-bold"
                          : "text-emerald-300"
                      }
                    >
                      {fillPct}% ({usedBytes}B / {limitBytes}B)
                    </span>
                  </div>
                  <div className="h-3 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className={`h-full transition-all duration-300 ${
                        callPhase === "overflow"
                          ? "bg-rose-500"
                          : fillPct >= 80
                          ? "bg-amber-400"
                          : "bg-sky-400"
                      }`}
                      style={{ width: `${fillPct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="md:col-span-7 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400 uppercase tracking-wider">
                    Call Stack Memory (Grows Downward Toward Guard Page)
                  </span>
                  <span className="text-sky-300">Phase: {callPhase.toUpperCase()}</span>
                </div>

                <div className="space-y-2">
                  <div className="px-3.5 py-2 rounded-xl bg-indigo-950/50 border border-indigo-500/40 font-mono text-xs text-indigo-200 flex justify-between">
                    <span>main() — Caller Root Frame</span>
                    <span className="text-indigo-400">Pinned Base</span>
                  </div>

                  {callFrames.length === 0 ? (
                    <div className="py-8 text-center font-mono text-xs text-slate-500 border border-dashed border-slate-800 rounded-xl">
                      No active recurse() frames on the stack right now.
                    </div>
                  ) : (
                    callFrames.map((frame, idx) => {
                      const isTop = idx === callFrames.length - 1;
                      return (
                        <div
                          key={frame.id}
                          className={`px-3.5 py-2.5 rounded-xl border font-mono text-xs flex items-center justify-between transition-all duration-300 ${
                            callPhase === "overflow" && isTop
                              ? "bg-rose-950/70 border-rose-400 text-rose-200"
                              : isTop
                              ? "bg-sky-950/70 border-sky-400 text-sky-200"
                              : "bg-slate-900 border-slate-700 text-slate-300"
                          }`}
                        >
                          <div>
                            <span className="text-slate-500 mr-2">#{idx + 1}</span>
                            <strong className="text-white">
                              {frame.funcName}({frame.arg})
                            </strong>
                            <span className="ml-2 text-slate-400">
                              [ret_addr + n={frame.arg} · {frame.bytes}B]
                            </span>
                          </div>
                          {isTop && (
                            <span className="px-2 py-0.5 rounded bg-sky-500/20 border border-sky-400 text-sky-300 text-[10px] font-bold">
                              ← RSP
                            </span>
                          )}
                        </div>
                      );
                    })
                  )}

                  {/* OS Guard Page */}
                  <div
                    className={`px-3.5 py-2 rounded-xl border font-mono text-xs flex items-center justify-between ${
                      callPhase === "overflow"
                        ? "bg-rose-600/30 border-rose-400 text-rose-200 animate-pulse font-bold"
                        : "bg-rose-950/20 border-rose-900/60 text-rose-400/80"
                    }`}
                  >
                    <span>🚧 OS GUARD PAGE (Unmapped Boundary at {limitBytes}B)</span>
                    <span>{callPhase === "overflow" ? "SIGSEGV BREACH!" : "Protected"}</span>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`rounded-xl p-3.5 font-mono text-xs flex items-start gap-2.5 border ${
                callPhase === "overflow"
                  ? "bg-rose-950/50 border-rose-500/50 text-rose-200"
                  : callPhase === "done"
                  ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-200"
                  : "bg-slate-950 border-slate-800 text-sky-300"
              }`}
            >
              <span>{callPhase === "overflow" ? "💥" : callPhase === "done" ? "✅" : "🔬"}</span>
              <span className="leading-relaxed">{callMsg}</span>
            </div>
          </div>
        </section>

        {/* SECTION 4: STEP-BY-STEP MECHANICS, BEGINNER TRAPS & COMPLEXITY */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-6">
          <h2 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <span>📚</span> Step-by-Step Mechanics, Traps &amp; Complexity
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-cyan-400">1️⃣ Valid Parentheses 3-Rule Engine</h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                <li><strong>Opener (<code className="font-mono text-cyan-300">( [ &#123;</code>):</strong> Push onto <code className="font-mono">CharStack</code>.</li>
                <li><strong>Closer (<code className="font-mono text-emerald-300">) ] &#125;</code>):</strong> Fail immediately if stack is empty; otherwise pop and verify exact pair match.</li>
                <li><strong>End of String (<code className="font-mono text-amber-300">\0</code>):</strong> Valid <em>only</em> if <code className="font-mono">isStackEmpty(st)</code> is true.</li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-sky-400">2️⃣ What Lives Inside a C Stack Frame?</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Each function call reserves an activation record on the thread&apos;s stack (~1–8 MB total OS budget):
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-sky-300 space-y-1">
                <div>1. Return address (where to resume in caller)</div>
                <div>2. Saved base pointer (caller&apos;s frame base)</div>
                <div>3. Parameters &amp; local variables (e.g. int n, buffers)</div>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-rose-400">3️⃣ Beginner Traps to Avoid</h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
                <li><strong>Popping before checking empty:</strong> Calling <code className="font-mono text-rose-300">pop()</code> on <code className="font-mono">{`")("`}</code> causes array underflow (<code className="font-mono">data[-1]</code>).</li>
                <li><strong>Leaking heap on early mismatch:</strong> Always call <code className="font-mono">destroyCharStack(st)</code> before returning <code className="font-mono">false</code> inside the loop!</li>
                <li><strong>Giant local arrays:</strong> Putting <code className="font-mono">int a[5000000]</code> on the stack causes instant overflow—use <code className="font-mono">malloc()</code> on the heap instead.</li>
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-emerald-400">4️⃣ Time &amp; Space Complexity Summary</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400">
                      <th className="py-2 pr-3">Task / Operation</th>
                      <th className="py-2 pr-3">Time</th>
                      <th className="py-2">Space</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-200 divide-y divide-slate-800/70">
                    <tr>
                      <td className="py-2 pr-3">Verify length N string</td>
                      <td className="py-2 pr-3 text-emerald-300">O(N)</td>
                      <td className="py-2 text-amber-300">O(N) worst</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">CharStack push / pop</td>
                      <td className="py-2 pr-3 text-emerald-300">O(1) amort.</td>
                      <td className="py-2 text-emerald-300">O(1) per char</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">Recursion depth D</td>
                      <td className="py-2 pr-3 text-emerald-300">O(D)</td>
                      <td className="py-2 text-rose-300">O(D) stack</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">Iterative loop rewrite</td>
                      <td className="py-2 pr-3 text-emerald-300">O(D)</td>
                      <td className="py-2 text-emerald-300">O(1) stack</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: CODE DEMO */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <span>🛠️</span> Runnable C Implementation
          </h2>
          <EditableCCodeBlock
            code={demoCode}
            initialCode={demoCode}
            title="ExampleDiscussionValidParentheDemo.c"
          />
        </section>

        {/* SECTION 6: FAQS */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <FAQTemplate questions={questions} />
        </section>

        {/* SECTION 7: PRINTABLE NOTE */}
        <section ref={addRef} className="reveal-section max-w-5xl mx-auto mb-12">
          <PlainTextPrint
            content={noteText}
            title="DSA Topic Note: Valid Parentheses Verification & Call Stack Overflow Simulation in C"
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
