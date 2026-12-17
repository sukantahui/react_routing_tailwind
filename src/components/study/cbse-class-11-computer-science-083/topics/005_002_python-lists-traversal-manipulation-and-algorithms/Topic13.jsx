import React, { useState, useEffect } from "react";
import {
  Download, FileText, Printer, CheckCircle2, RotateCcw,
  Award, BookOpen, Sparkles, Terminal
} from "lucide-react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import PythonCodeBlock from "../../../../../common/PythonCodeBlock";

const MASTER_CHECKLIST = [
  { id: "lchk0", text: "Lists are ordered, mutable, heterogeneous, dynamically sized reference containers (nested len counts 1 per inner list)" },
  { id: "lchk1", text: "Creation via [], list(iterable), list(range()); avoid [[0]*c]*r reference trap by using comprehensions" },
  { id: "lchk2", text: "Indexing returns single item (IndexError if invalid); slicing L[start:stop:step] ALWAYS returns a NEW sub-list" },
  { id: "lchk3", text: "Mutability & Aliasing: B = A shares same id(A); B = A[:] or L.copy() isolates flat copies; L[a:b] = [...] resizes in place" },
  { id: "lchk4", text: "Operators: + (new list), += (in-place extend!), * (repeat), in (top-level only), < > (element-by-element)" },
  { id: "lchk5", text: "Traversal: 'for x in L: x = 0' does NOT change L; use 'for i in range(len(L)):' or enumerate(L) for edits" },
  { id: "lchk6", text: "append(item) adds 1 slot (nested if list); extend(iterable) unpacks items; insert(i, val) clamps out-of-range indices" },
  { id: "lchk7", text: "pop([i]) deletes by index & RETURNS element; remove(val) deletes FIRST match & returns None; del L[a:b] deletes slices" },
  { id: "lchk8", text: "Utility: count(val), index(val) (no .find() on lists!), reverse(), sort() -> ALL mutators return None!" },
  { id: "lchk9", text: "Built-ins: len(), min(), max(), sum() (numeric only), sorted(iter) (works on any iterable, returns NEW list)" },
  { id: "lchk10", text: "Memory: copy.copy() / L.copy() / L[:] share inner sublists (shallow); copy.deepcopy() clones all nested levels" },
  { id: "lchk11", text: "Core Algorithms: Linear search, manual min/max starting from L[0], duplicate-safe distinct 2nd maximum" },
  { id: "lchk12", text: "Advanced Processing: Adjacent swap range(0, len(L)-1, 2), ordered deduplication, frequency tally, 2D matrix addition" }
];

const MASTER_CHEATSHEET_TXT = `CBSE CLASS 11 COMPUTER SCIENCE (083) - UNIT II PYTHON LISTS
MASTER REVISION & EXAM REFERENCE SHEET (MODULE 005_002)
==================================================================

1. LIST PROPERTIES & CREATION
   - Ordered, Mutable, Heterogeneous sequence: L = [101, "Asha", 94.5, [1, 2]]
   - list("CS") -> ['C', 'S'] | list(range(2, 9, 2)) -> [2, 4, 6, 8]
   - 2D Matrix TRAP: [[0]*2]*3 shares rows! Use [[0]*2 for _ in range(3)]!

2. INDEXING, SLICING & ALIASING
   - L[i] -> item (IndexError if invalid); L[start:stop:step] -> ALWAYS new list
   - L[::-1] -> reversed copy (L unchanged); L[:] -> shallow copy
   - Alias B = A (A is B is True) vs Copy B = A.copy() (A is B is False)
   - L[1:3] = [7, 8, 9] grows/shrinks contiguous slice; L[1:3] = [] deletes!

3. OPERATORS & TRAVERSAL
   - L + [x] -> new list; L += [x] -> mutates IN-PLACE (aliases change too!)
   - 2 in [1, [2], 3] -> False; [2] in [1, [2], 3] -> True
   - [1, 20] > [1, 3, 9] -> True (first mismatch 20 > 3 decides)
   - 'for x in L: x = 0' does NOT edit L; use L[i] = 0 via range(len(L))!

4. INSERTION & DELETION (RETURN VALUE WATCH!)
   - L.append(x)      : Adds 1 element (box stays boxed) -> returns None
   - L.extend(iter)   : Unpacks elements (extend(5) -> TypeError) -> returns None
   - L.insert(i, val) : Inserts BEFORE i (out-of-range clamps) -> returns None
   - L.pop([idx])     : Removes by index (default -1), RETURNS removed item (IndexError)
   - L.remove(val)    : Removes FIRST match by value, returns None (ValueError)
   - L.clear()        : Empties list -> [] (returns None); del L removes variable

5. SEARCH, SORTING & BUILT-INS
   - L.count(x), L.index(x[, s, e]) (Lists do NOT have .find()!)
   - L.sort(), L.reverse() -> Mutate IN-PLACE, return None! (Never write L = L.sort()!)
   - sorted(iter, reverse=True) -> Accepts list/tuple/str, preserves input, returns NEW list
   - sum(L) -> Numeric only (TypeError on strings)

6. SHALLOW COPY vs DEEP COPY & KEY ALGORITHMS
   - A.copy() / A[:] / copy.copy(A) : New outer list, SHARED inner lists (A[0] is B[0])
   - copy.deepcopy(A)               : Independent at all nested depths (A[0] is not B[0])
   - Linear Search : return i on match, return -1 AFTER loop
   - Manual Max/Min: initialize mn = mx = L[0] (never 0!)
   - Adjacent Swap : for i in range(0, len(L)-1, 2): L[i], L[i+1] = L[i+1], L[i]
`;

const QUICK_SELF_CHECK = [
  {
    q: "1. Predict the exact output: L = [1, 2]; L.append([3, 4]); print(len(L), L.pop())",
    options: ["4 4", "3 [3, 4]", "4 [3, 4]", "3 None"],
    correct: 1,
    exp: "append([3, 4]) adds 1 nested sublist element -> len(L) is 3. Then L.pop() removes and returns that last element [3, 4]."
  },
  {
    q: "2. What is printed by:\nA = [3, 1, 2]; x = A.sort(); print(x, sorted(A, reverse=True))",
    options: ["[1, 2, 3] [3, 2, 1]", "None [3, 2, 1]", "None None", "[3, 2, 1] None"],
    correct: 1,
    exp: "A.sort() mutates A in place and returns None! sorted(A, reverse=True) returns a NEW descending list [3, 2, 1]."
  },
  {
    q: "3. What happens on executing: A = [[1, 2], [3, 4]]; B = A.copy(); B[0][1] = 99; print(A[0][1])",
    options: ["2", "99", "IndexError", "TypeError"],
    correct: 1,
    exp: "A.copy() performs a SHALLOW copy, so A[0] and B[0] reference the same inner list -> A[0][1] becomes 99!"
  },
  {
    q: "4. Which statement raises AttributeError?",
    options: ["[1, 2].index(2)", "[1, 2].find(2)", "[1, 2].count(9)", "[1, 2].clear()"],
    correct: 1,
    exp: "Python lists do NOT have a .find() method (only strings do); calling .find() on a list raises AttributeError."
  }
];

export default function Topic13() {
  const [checked, setChecked] = useState(() => {
    try {
      const saved = localStorage.getItem("cbse11_cs083_005_002_checklist");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem("cbse11_cs083_005_002_checklist", JSON.stringify(checked));
    } catch {
      // ignore storage error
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
    a.download = "CBSE_Class11_CS_083_Python_Lists_Revision_Sheet.txt";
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
              Module 005_002 · Topic 13
            </span>
            <span className="px-3 py-1 bg-sky-500/15 text-sky-300 border border-sky-500/30 text-xs font-bold rounded-full">
              Downloadable Documents &amp; A4 Revision Hub
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Downloadable Documents &amp; Master Python Lists Cheat Sheet
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-4xl">
            Download consolidated Class XI (083) Python Lists study notes, print the A4 formula card, verify every method return value, and track mastery across all 13 list topics.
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
                CBSE Class 11 List Mastery Checklist ({completedCount}/{MASTER_CHECKLIST.length} Ready)
              </h2>
              <p className="text-xs text-slate-400">Progress is saved locally in your browser.</p>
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

        {/* RETURN VALUE & MUTABILITY REFERENCE MATRIX */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <BookOpen size={19} className="text-sky-400" /> Return Value &amp; Mutation Cheat Matrix (Most Tested in CBSE)
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 font-mono">
                <tr>
                  <th className="px-3 py-2.5 border-b border-slate-800">Operation / Function</th>
                  <th className="px-3 py-2.5 border-b border-slate-800">Mutates Original L?</th>
                  <th className="px-3 py-2.5 border-b border-slate-800">Return Value</th>
                  <th className="px-3 py-2.5 border-b border-slate-800">Error / Exam Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {[
                  ["append(x), extend(it), insert(i,x)", "YES", "None", "extend(5) -> TypeError; append([1,2]) nests"],
                  ["pop([idx])", "YES", "Removed element", "IndexError on empty or invalid index"],
                  ["remove(val), clear()", "YES", "None", "remove() deletes FIRST match; ValueError if absent"],
                  ["sort(reverse=...), reverse()", "YES", "None", "NEVER write L = L.sort()!"],
                  ["sorted(iter), L[::-1], L.copy()", "NO", "NEW list", "sorted() accepts any iterable; L.copy() is shallow"],
                  ["copy.deepcopy(L)", "NO", "Deep isolated copy", "Safe for 2D nested lists"],
                  ["count(x), index(x)", "NO", "int count / index", "index() raises ValueError; NO .find() on lists"]
                ].map(([op, mut, ret, note], i) => (
                  <tr key={i} className="bg-slate-900/40">
                    <td className="px-3 py-2 font-mono text-sky-300 font-bold">{op}</td>
                    <td className="px-3 py-2 font-semibold text-amber-300">{mut}</td>
                    <td className="px-3 py-2 font-mono text-emerald-300">{ret}</td>
                    <td className="px-3 py-2 text-slate-300">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* CONSOLIDATED PYTHON SCRIPT */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <Terminal size={19} className="text-emerald-400" />
            All-In-One Python Lists Master Script
          </div>
          <PythonCodeBlock
            title="master_lists_revision.py"
            code={`import copy
L = [30, 10, 40, 10]
L.append(50); L.extend([60, 70]); L.insert(1, 20)
print("Popped last:", L.pop(), "| Sorted copy:", sorted(L))

mat = [[1, 2], [3, 4]]
deep = copy.deepcopy(mat)
deep[0][0] = 999
print("Original mat untouched:", mat, "| Deep copy:", deep)`}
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

        {/* TEACHER & PRINTABLE DOCUMENT */}
        <Teacher />
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 sm:p-6">
          <div className="flex items-center gap-2 text-slate-200 font-bold text-sm mb-3">
            <FileText size={16} className="text-emerald-400" />
            Printable Complete Lists Cheat Sheet (Coder &amp; AccoTax Branded Printout)
          </div>
          <PlainTextPrint
            content={MASTER_CHEATSHEET_TXT}
            title="CBSE_Class11_CS_083_Lists_Master_Notes"
            buttonText="Print Branded Master Sheet"
          />
        </div>

      </div>
    </div>
  );
}
