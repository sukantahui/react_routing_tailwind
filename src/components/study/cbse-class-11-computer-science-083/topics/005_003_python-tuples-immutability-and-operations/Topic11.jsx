import React, { useState, useEffect } from "react";
import {
  Download, FileText, Printer, CheckCircle2, RotateCcw,
  Award, BookOpen, Sparkles, Terminal
} from "lucide-react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import PythonCodeBlock from "../../../../../common/PythonCodeBlock";

const MASTER_CHECKLIST = [
  { id: "tchk0", text: "Tuples are ordered, immutable, heterogeneous sequences that allow duplicate values" },
  { id: "tchk1", text: "Crucial Comma Rule: () is empty tuple; (5) is int; (5,) or 5, is a 1-element tuple; tuple(iter) unpacks iterables" },
  { id: "tchk2", text: "Indexing returns scalar items; slicing T[start:stop:step] ALWAYS returns a tuple (1-item slice prints (x,))" },
  { id: "tchk3", text: "Immutability vs Nested Mutables: T[1] = [9] raises TypeError, yet T[1].append(9) on (1, [2, 3]) succeeds!" },
  { id: "tchk4", text: "Operators: + requires (x,) for single items; += creates a NEW tuple (aliases unchanged!); (5)*3=15 vs (5,)*3=(5,5,5)" },
  { id: "tchk5", text: "Traversal: 'for x in t', 'while i < len(t)', and structured pair unpacking 'for a, b in pairs'" },
  { id: "tchk6", text: "Built-ins & Only 2 Methods: count(), index() (NO .sort() or .append!); sorted(t) returns a LIST [...]" },
  { id: "tchk7", text: "Tuple Packing & Unpacking: t = 1, 2, 3; a, b = b, a Simultaneous Swap; *rest collects leftovers as list" },
  { id: "tchk8", text: "Returning Multiple Values: 'return a, b' packs into 1 tuple; divmod(a, b) returns (a // b, a % b)" },
  { id: "tchk9", text: "Conversions: Indirect tuple update roundtrip -> L = list(T); mutate L; T = tuple(L)" },
  { id: "tchk10", text: "Design Choice: Lower RAM, read-only integrity, and hashable dictionary keys (when all items are immutable)" }
];

const MASTER_CHEATSHEET_TXT = `CBSE CLASS 11 COMPUTER SCIENCE (083) - UNIT II PYTHON TUPLES
MASTER REVISION & EXAM REFERENCE SHEET (MODULE 005_003)
==================================================================

1. CREATION & THE CRUCIAL COMMA RULE
   - Empty tuple       : ()  or  tuple()
   - 1-element TRAP    : (5) is int! ('Hi') is str!
   - Correct 1-element : (5,)  or  5,   ('Hi',)
   - Implicit packing  : t = 10, 20, 30 -> (10, 20, 30)
   - Constructor       : tuple("CS") -> ('C', 'S') | tuple(123) -> TypeError

2. INDEXING & SLICING
   - T[i] -> scalar item (IndexError if out of bounds)
   - T[start:stop:step] -> ALWAYS returns a NEW tuple (clamps out-of-range)
   - Single-item slice prints comma: T[1:2] -> (20,)
   - T[::-1] -> new reversed tuple

3. IMMUTABILITY & NESTED MUTABLES
   - T = (1, [2, 3])
     * T[0] = 99      -> TypeError ('tuple' object does not support item assignment)
     * T[1] = [8, 9]  -> TypeError
     * T[1].append(4) -> SUCCEEDS! T becomes (1, [2, 3, 4])
   - Hashability: (1, 2) IS hashable (valid dict key); (1, [2, 3]) is NOT!

4. OPERATORS (+, +=, *, in, <)
   - t + (3,)   -> new tuple ((3) raises TypeError!)
   - t += (3,)  -> rebinds t to NEW tuple (aliases untouched, unlike list +=!)
   - (5,) * 3   -> (5, 5, 5)  |  (5) * 3 -> 15!
   - <, >       -> element-by-element from index 0

5. BUILT-INS & ONLY 2 METHODS
   - Tuple methods ONLY: T.count(val), T.index(val[, start[, stop]])
   - Built-ins: len(T), min(T), max(T), sum(T), sorted(T)
   - TRAP: sorted(T) ALWAYS returns a LIST [...], NOT a tuple!

6. PACKING, UNPACKING, MULTI-RETURN & CONVERSIONS
   - Swapping : a, b = b, a (RHS evaluated first!)
   - Multi-return: return x, y -> returns single tuple (x, y)
   - divmod(17, 5) -> (3, 2)
   - Indirect tuple modification: L = list(T); L.append(x); T = tuple(L)
`;

const QUICK_SELF_CHECK = [
  {
    q: "1. What is the exact output of:\na = (10); b = (10,)\nprint(type(a).__name__, a * 2, type(b).__name__, b * 2)",
    options: ["tuple (10, 10) tuple (10, 10)", "int 20 tuple (10, 10)", "int 20 int 20", "tuple 20 tuple (10, 10)"],
    correct: 1,
    exp: "Without a trailing comma, (10) is int 10 -> 10 * 2 = 20. With trailing comma, (10,) is a 1-element tuple -> (10, 10)."
  },
  {
    q: "2. Predict output:\nT = (1, [2, 3])\nT[1].append(99)\nprint(T)",
    options: ["TypeError", "(1, [2, 3, 99])", "(1, [99, 2, 3])", "(1, [2, 3])"],
    correct: 1,
    exp: "Tuple slots cannot be reassigned, yet mutating a mutable list already stored at T[1] succeeds!"
  },
  {
    q: "3. What container type is returned by sorted((30, 10, 20))?",
    options: ["tuple", "list", "set", "AttributeError"],
    correct: 1,
    exp: "Built-in sorted() always returns a Python list ([10, 20, 30]), regardless of input iterable type."
  },
  {
    q: "4. Predict output:\na, b = 3, 7\na, b = b, a + b\nprint(a, b)",
    options: ["7 14", "7 10", "3 10", "10 7"],
    correct: 1,
    exp: "Tuple packing evaluates the right-hand side first: (7, 3 + 7) = (7, 10), then unpacks a=7, b=10."
  }
];

export default function Topic11() {
  const [checked, setChecked] = useState(() => {
    try {
      const saved = localStorage.getItem("cbse11_cs083_005_003_checklist");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem("cbse11_cs083_005_003_checklist", JSON.stringify(checked));
    } catch {
      // ignore storage errors
    }
  }, [checked]);

  const toggle = (id) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  const completedCount = MASTER_CHECKLIST.filter((item) => checked[item.id]).length;
  const pct = Math.round((completedCount / MASTER_CHECKLIST.length) * 100);

  const downloadCheatSheet = () => {
    const blob = new Blob([MASTER_CHEATSHEET_TXT], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "CBSE_Class11_CS_083_Python_Tuples_Revision_Sheet.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const quickScore = QUICK_SELF_CHECK.reduce(
    (acc, item, idx) => (answers[idx] === item.correct ? acc + 1 : acc),
    0
  );

  return (
    <div className="dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border border-emerald-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-bold rounded-full uppercase tracking-wider">
              Module 005_003 · Topic 11
            </span>
            <span className="px-3 py-1 bg-sky-500/15 text-sky-300 border border-sky-500/30 text-xs font-bold rounded-full">
              Downloadable Documents &amp; A4 Revision Hub
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Downloadable Documents &amp; Master Python Tuples Cheat Sheet
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-4xl">
            Download consolidated Class XI (083) Python Tuples notes, print the A4 formula card, verify the comma rule &amp; unpacking idioms, and track mastery across all 11 tuple concepts.
          </p>
          <div className="flex flex-wrap gap-3 pt-2 print:hidden">
            <button
              onClick={downloadCheatSheet}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-lg shadow-emerald-600/25 transition"
            >
              <Download size={17} /> Download Master Cheat Sheet (.txt)
            </button>
            <button
              onClick={() => window.print()}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold shadow-lg shadow-sky-600/25 transition"
            >
              <Printer size={17} /> Print A4 Revision Sheet
            </button>
          </div>
        </div>

        {/* MASTERY CHECKLIST */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Award size={20} className="text-amber-400" />
                CBSE Class 11 Tuple Mastery Checklist ({completedCount}/{MASTER_CHECKLIST.length} Ready)
              </h2>
              <p className="text-xs text-slate-400">Progress persists locally in your browser.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-extrabold font-mono">
                {pct}% Mastered
              </span>
              <button
                onClick={() => setChecked({})}
                className="flex items-center gap-1 text-xs text-slate-400 hover:text-white px-2.5 py-1 rounded-lg border border-slate-700"
              >
                <RotateCcw size={13} /> Reset
              </button>
            </div>
          </div>

          <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-sky-500 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {MASTER_CHECKLIST.map((item) => {
              const isDone = !!checked[item.id];
              return (
                <button
                  key={item.id}
                  onClick={() => toggle(item.id)}
                  className={`flex items-start gap-2.5 p-3 rounded-xl border text-left transition ${
                    isDone
                      ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-100"
                      : "bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700"
                  }`}
                >
                  <CheckCircle2
                    size={17}
                    className={`mt-0.5 shrink-0 ${isDone ? "text-emerald-400" : "text-slate-600"}`}
                  />
                  <span className={`text-xs leading-relaxed ${isDone ? "line-through opacity-80" : ""}`}>
                    {item.text}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TUPLE VS LIST QUICK EXAM TABLE */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <BookOpen size={19} className="text-sky-400" /> Quick Comparison: Tuple vs List (CBSE Board Favorite)
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 font-mono">
                <tr>
                  <th className="px-3 py-2.5 border-b border-slate-800">Feature</th>
                  <th className="px-3 py-2.5 border-b border-slate-800">Tuple</th>
                  <th className="px-3 py-2.5 border-b border-slate-800">List</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {[
                  ["Mutability", "Immutable (t[0]=x -> TypeError)", "Mutable (L[0]=x allowed)"],
                  ["1-Element Literal", "(x,)  (trailing comma mandatory!)", "[x]  (no trailing comma needed)"],
                  ["Methods Count", "2 methods only (count, index)", "11 methods (append, pop, sort, etc.)"],
                  ["+= Operator", "Creates NEW tuple (aliases unchanged)", "Mutates IN-PLACE (aliases change too!)"],
                  ["Dictionary Key?", "YES (when all items are immutable)", "NO (TypeError: unhashable type: 'list')"]
                ].map(([f, tCol, lCol], i) => (
                  <tr key={i} className="bg-slate-900/40">
                    <td className="px-3 py-2 font-semibold text-amber-300">{f}</td>
                    <td className="px-3 py-2 font-mono text-sky-300">{tCol}</td>
                    <td className="px-3 py-2 font-mono text-emerald-300">{lCol}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* CONSOLIDATED PYTHON SUMMARY SCRIPT */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <Terminal size={19} className="text-emerald-400" />
            All-In-One Tuple Revision Python Script
          </div>
          <PythonCodeBlock
            title="master_tuples_revision.py"
            code={`single = (42,)                     # Trailing comma!
record = ("Rohan", [88, 92])       # Tuple holding mutable list
record[1].append(95)               # Works! Outer slot unchanged
a, b = 10, 20; a, b = b, a         # Swap via packing/unpacking
T = (40, 10, 30)
print("Sorted tuple:", tuple(sorted(T)), "| Min/Max:", min(T), max(T))`}
          />
        </div>

        {/* RAPID 4-QUESTION DIAGNOSTIC */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles size={18} className="text-sky-400" /> Quick Revision Diagnostic (4 MCQs)
            </h2>
            {submitted && (
              <span className="px-3 py-1 rounded-full bg-sky-500/20 border border-sky-500/40 text-sky-300 text-xs font-extrabold">
                Score: {quickScore} / {QUICK_SELF_CHECK.length}
              </span>
            )}
          </div>
          <div className="space-y-4">
            {QUICK_SELF_CHECK.map((item, qIdx) => (
              <div key={qIdx} className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 space-y-2.5">
                <pre className="text-sm font-semibold text-white font-mono whitespace-pre-wrap">{item.q}</pre>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {item.options.map((opt, oIdx) => {
                    const chosen = answers[qIdx] === oIdx;
                    let cls = "border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600";
                    if (submitted) {
                      if (oIdx === item.correct) cls = "border-emerald-500 bg-emerald-500/20 text-emerald-200 font-bold";
                      else if (chosen) cls = "border-rose-500 bg-rose-500/20 text-rose-200";
                    } else if (chosen) {
                      cls = "border-sky-500 bg-sky-500/20 text-sky-200 font-bold";
                    }
                    return (
                      <button
                        key={oIdx}
                        disabled={submitted}
                        onClick={() => setAnswers((p) => ({ ...p, [qIdx]: oIdx }))}
                        className={`px-3 py-2 rounded-lg border text-left text-xs font-mono transition ${cls}`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <div className="text-xs text-slate-400 bg-slate-900/80 rounded-lg p-2.5 border border-slate-800">
                    <span className="font-bold text-emerald-400">Explanation: </span>{item.exp}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            {!submitted ? (
              <button
                onClick={() => setSubmitted(true)}
                className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold"
              >
                Check Quick Answers
              </button>
            ) : (
              <button
                onClick={() => { setSubmitted(false); setAnswers({}); }}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-bold"
              >
                Retry Diagnostic
              </button>
            )}
          </div>
        </div>

        <Teacher />
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 sm:p-6">
          <div className="flex items-center gap-2 text-slate-200 font-bold text-sm mb-3">
            <FileText size={16} className="text-emerald-400" />
            Printable Complete Tuples Cheat Sheet (Coder &amp; AccoTax Branded Printout)
          </div>
          <PlainTextPrint
            content={MASTER_CHEATSHEET_TXT}
            title="CBSE_Class11_CS_083_Tuples_Master_Notes"
            buttonText="Print Branded Master Sheet"
          />
        </div>

      </div>
    </div>
  );
}
