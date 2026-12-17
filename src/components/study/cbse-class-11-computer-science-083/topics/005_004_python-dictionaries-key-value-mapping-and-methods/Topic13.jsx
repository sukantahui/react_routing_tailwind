import React, { useState, useEffect } from "react";
import {
  Download, FileText, Printer, CheckCircle2, RotateCcw,
  Award, BookOpen, Sparkles, Terminal
} from "lucide-react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import PythonCodeBlock from "../../../../../common/PythonCodeBlock";

const MASTER_CHECKLIST = [
  { id: "dchk0", text: "Dictionaries are insertion-ordered (3.7+), mutable key-value mappings with O(1) average key lookup; no D[0:2] slicing" },
  { id: "dchk1", text: "Creation: {} creates empty dict (NOT set!); dict(zip(k, v)); dict.fromkeys(seq, val) (never pass mutable []!)" },
  { id: "dchk2", text: "Key Rules: Keys MUST be immutable/hashable (int, str, pure tuple) and unique (duplicate keys overwrite value; 1 == True)" },
  { id: "dchk3", text: "Value Rules: Zero restrictions—values may repeat freely and store lists, sets, None, or nested dicts" },
  { id: "dchk4", text: "Access: D[key] raises KeyError if absent; D.get(key, default) safely returns None/default without modifying D" },
  { id: "dchk5", text: "Mutability: D[k] = v adds new key or updates existing key; D.update(other) merges in-place returning None" },
  { id: "dchk6", text: "Deletion: del D[k], D.pop(k[, def]) (returns value), D.popitem() (LIFO (k, v) tuple), D.clear()" },
  { id: "dchk7", text: "Membership: 'x in D' checks KEYS ONLY in O(1)—must use 'x in D.values()' to test values" },
  { id: "dchk8", text: "Methods: keys(), values(), items() dynamic views; setdefault(k, d) mutates D when k missing; shallow copy()" },
  { id: "dchk9", text: "Built-ins: len(D), sorted(D), max(D), min(D) act on KEYS! Use D.values() or max(D, key=D.get) for values" },
  { id: "dchk10", text: "Iteration: 'for k in D:', 'for v in D.values():', 'for k, v in D.items():'; delete safely using list(D)" },
  { id: "dchk11", text: "Applications: Char/Word frequency counters via freq.get(k, 0) + 1, topper lookup, and phonebook CRUD" },
  { id: "dchk12", text: "Nested Dictionaries: Table records db[roll]['marks']['CS'] & safe chained db.get(roll, {}).get('name')" }
];

const MASTER_CHEATSHEET_TXT = `CBSE CLASS 11 COMPUTER SCIENCE (083) - UNIT II PYTHON DICTIONARIES
MASTER REVISION & EXAM REFERENCE SHEET (MODULE 005_004)
=======================================================================

1. CONCEPT & CREATION
   - Associative mapping: unique hashable KEY -> any VALUE (insertion-ordered 3.7+)
   - Empty dict : {} or dict()  (NOTE: {} is NEVER an empty set; set() is!)
   - Merge lists: dict(zip(keys, values))
   - fromkeys   : dict.fromkeys(['A', 'B'], 0)  -> avoid passing mutable []!

2. KEY RULES vs VALUE RULES
   - KEYS   : MUST be immutable (int, float, str, bool, pure tuple (1, 2)).
              Forbidden -> TypeError: list, dict, set, tuple-with-list (1, [2]).
              Unique: duplicate key overwrites value; 1 == True == 1.0 collide!
   - VALUES : Any type (mutable or immutable), duplicates freely allowed!

3. ACCESSING, UPDATING & DELETING
   - D[k]              : Raises KeyError if k absent
   - D.get(k, alt)     : Returns value or alt (default None); D unchanged
   - D.setdefault(k,d) : Returns value if k present; else inserts D[k]=d & returns d
   - D.update(other)   : Merges in-place -> returns None!
   - D.pop(k[, alt])   : Deletes k & RETURNS value (requires key argument!)
   - D.popitem()       : Deletes LAST inserted entry (LIFO) -> returns (k, v) tuple
   - del D[k] / clear(): Removes key / Empties dict -> {}

4. MEMBERSHIP, BUILT-INS & LOOPS (ALL ACT ON KEYS!)
   - x in D            : Checks KEYS only! Use x in D.values() for values!
   - sorted(D)         : Returns sorted LIST of KEYS!
   - min(D) / max(D)   : Min / Max KEY! (Use max(D, key=D.get) for key of max value)
   - D.keys()/values()/items() : Live dynamic views (wrap list(...) before indexing)
   - Deleting in loop  : Iterate over list(D.keys()) to avoid RuntimeError!

5. KEY CBSE PRACTICAL IDIOMS
   - Frequency Counter : d[w] = d.get(w, 0) + 1
   - Safe Nested Read  : students.get(roll, {}).get('name', 'Missing')
`;

const QUICK_SELF_CHECK = [
  {
    q: "1. What is the exact output of:\nD = {'A': 95, 'B': 88}\nprint(95 in D, 95 in D.values(), D.get('C', 0))",
    options: ["True True 0", "False True 0", "False False None", "True False 0"],
    correct: 1,
    exp: "'in D' inspects keys only (95 not a key -> False). 95 is in D.values() (True). D.get('C', 0) returns fallback 0."
  },
  {
    q: "2. Predict exact output:\nD = {'c': 10, 'a': 90, 'b': 50}\nprint(max(D), sorted(D)[0])",
    options: ["90 10", "'c' 'a'", "'a' 'a'", "90 'a'"],
    correct: 1,
    exp: "Both max(D) and sorted(D) operate purely on dictionary KEYS ('a', 'b', 'c'), returning 'c' and 'a'."
  },
  {
    q: "3. Which statement creates a dictionary where appending to d['X'] ALSO mutates d['Y']?",
    options: [
      "d = {'X': [], 'Y': []}",
      "d = dict.fromkeys(['X', 'Y'], [])",
      "d = {k: [] for k in ['X', 'Y']}",
      "d = dict(X=[], Y=[])"
    ],
    correct: 1,
    exp: "dict.fromkeys(['X', 'Y'], []) shares a SINGLE mutable list object reference across every key!"
  },
  {
    q: "4. What is printed by:\nD = {'X': 1, 'Y': 2}\nk, v = D.popitem()\nprint(k, v, len(D))",
    options: ["X 1 1", "Y 2 1", "None 2 1", "KeyError"],
    correct: 1,
    exp: "popitem() pops the most recently inserted pair (LIFO) -> ('Y', 2), leaving len(D) == 1."
  }
];

export default function Topic13() {
  const [checked, setChecked] = useState(() => {
    try {
      const saved = localStorage.getItem("cbse11_cs083_005_004_checklist");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem("cbse11_cs083_005_004_checklist", JSON.stringify(checked));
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
    a.download = "CBSE_Class11_CS_083_Python_Dictionaries_Revision_Sheet.txt";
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
              Module 005_004 · Topic 13
            </span>
            <span className="px-3 py-1 bg-sky-500/15 text-sky-300 border border-sky-500/30 text-xs font-bold rounded-full">
              Downloadable Documents &amp; A4 Revision Hub
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Downloadable Documents &amp; Master Python Dictionaries Cheat Sheet
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-4xl">
            Download consolidated Class XI (083) Python Dictionaries study notes, print the A4 quick-reference sheet, verify every method signature, and track mastery across all 13 topics.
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
                CBSE Class 11 Dictionary Mastery Checklist ({completedCount}/{MASTER_CHECKLIST.length} Ready)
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

        {/* METHOD REFERENCE TABLE */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <BookOpen size={19} className="text-sky-400" /> Quick Reference: Dictionary Methods &amp; Key Traps
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 font-mono">
                <tr>
                  <th className="px-3 py-2.5 border-b border-slate-800">Method / Built-in</th>
                  <th className="px-3 py-2.5 border-b border-slate-800">Return Value</th>
                  <th className="px-3 py-2.5 border-b border-slate-800">Critical CBSE Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {[
                  ["D.get(k, alt=None)", "Value or fallback", "Never raises KeyError and never modifies D"],
                  ["D.setdefault(k, alt=None)", "Existing val OR newly set alt", "Inserts D[k]=alt if k absent"],
                  ["D.update(other)", "None (mutates in-place!)", "Overwrites overlapping keys cleanly"],
                  ["D.pop(k[, alt]) / D.popitem()", "Deleted value / LIFO (k, v)", "pop() requires key arg; popitem() takes 0 args"],
                  ["D.keys() / values() / items()", "Live dynamic view objects", "Cast list(...) to index or freeze"],
                  ["sorted(D), min(D), max(D)", "Sorted KEY list / min or max KEY", "Use D.values() or max(D, key=D.get) for values"]
                ].map(([m, ret, note], i) => (
                  <tr key={i} className="bg-slate-900/40">
                    <td className="px-3 py-2 font-mono text-sky-300 font-bold">{m}</td>
                    <td className="px-3 py-2 font-mono text-emerald-300">{ret}</td>
                    <td className="px-3 py-2 text-slate-300">{note}</td>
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
            All-In-One Dictionary Revision Python Script
          </div>
          <PythonCodeBlock
            title="master_dictionaries_revision.py"
            code={`sentence = "cbse python cbse cs 083"
freq = {}
for word in sentence.split():
    freq[word] = freq.get(word, 0) + 1

print("Word Freq :", freq)
print("Top Word  :", max(freq, key=freq.get))
print("Sorted Key:", sorted(freq))`}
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
            Printable Complete Dictionaries Cheat Sheet (Coder &amp; AccoTax Branded Printout)
          </div>
          <PlainTextPrint
            content={MASTER_CHEATSHEET_TXT}
            title="CBSE_Class11_CS_083_Dictionaries_Master_Notes"
            buttonText="Print Branded Master Sheet"
          />
        </div>

      </div>
    </div>
  );
}
