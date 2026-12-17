import React, { useState } from "react";
import {
  Zap, Award, CheckCircle2, XCircle, RotateCcw, Terminal, Trophy
} from "lucide-react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import PythonCodeBlock from "../../../../../common/PythonCodeBlock";

const DICT_DRILLS = [
  {
    id: 1,
    code: "D = {'A': 10, 'B': 20}\nprint(D.get('C', 99))",
    expected: "99",
    hint: ".get('C', 99) returns fallback 99 when 'C' is missing."
  },
  {
    id: 2,
    code: "D = {'c': 5, 'a': 90, 'b': 12}\nprint(max(D))",
    expected: "c",
    hint: "max(D) inspects KEYS alphabetically ('c' > 'b' > 'a'), NOT values!"
  },
  {
    id: 3,
    code: "D = {'X': 1, 'Y': 2, 'X': 9}\nprint(len(D))",
    expected: "2",
    hint: "Duplicate key 'X' overwrites the first entry."
  },
  {
    id: 4,
    code: "D = {'CS': 96}\nprint(D.setdefault('CS', 50))",
    expected: "96",
    hint: "'CS' already exists in D, so setdefault returns existing value 96 unchanged."
  },
  {
    id: 5,
    code: "D = {1: 'One', 2: 'Two'}\nprint('One' in D)",
    expected: "False",
    hint: "'in D' searches keys {1, 2} ONLY, never values."
  }
];

const EXAM_QUESTIONS = [
  {
    id: 1,
    category: "Empty Dict vs Set",
    q: "What is the output of:\na = {}\nprint(type(a).__name__)",
    options: ["set", "dict", "tuple", "NoneType"],
    correct: 1,
    exp: "Empty curly braces {} always create a dictionary (dict). Empty sets require set()."
  },
  {
    id: 2,
    category: "Key Hashability",
    q: "Which of these will raise TypeError when defined?",
    options: ["{(1, 2): 'ok'}", "{1.5: [1, 2]}", "{(1, [2]): 'fail'}", "{'k': None}"],
    correct: 2,
    exp: "Tuple (1, [2]) contains a mutable list, making the key unhashable (TypeError)."
  },
  {
    id: 3,
    category: "1 == True Trap",
    q: "Predict output:\nD = {1: 'A', True: 'B', 1.0: 'C'}\nprint(len(D), D[True])",
    options: ["3 B", "1 C", "2 B", "1 B"],
    correct: 1,
    exp: "1, True, and 1.0 are equal with identical hashes, so they collapse into key 1 with latest value 'C'."
  },
  {
    id: 4,
    category: "Subscript vs get()",
    q: "Predict exact output:\nD = {'CS': 0}\nprint(D.get('CS', 100), D.get('Art', 100))",
    options: ["100 100", "0 100", "0 None", "KeyError"],
    correct: 1,
    exp: "Key 'CS' exists with value 0 (so fallback 100 is ignored), while missing 'Art' returns 100."
  },
  {
    id: 5,
    category: "fromkeys Trap",
    q: "Predict output:\nd = dict.fromkeys(['A', 'B'], [])\nd['A'].append(10)\nprint(d['B'])",
    options: ["[]", "[10]", "None", "KeyError"],
    correct: 1,
    exp: "Passing mutable [] to fromkeys assigns the exact same list object to both 'A' and 'B'."
  },
  {
    id: 6,
    category: "update() Return",
    q: "What is printed by:\nD = {'a': 1}\nres = D.update({'b': 2})\nprint(res, D)",
    options: ["{'a': 1, 'b': 2} {'a': 1, 'b': 2}", "None {'a': 1, 'b': 2}", "{'b': 2} {'a': 1}", "TypeError"],
    correct: 1,
    exp: "D.update() mutates D in-place and returns None."
  },
  {
    id: 7,
    category: "pop vs popitem",
    q: "Predict output:\nD = {'P': 10, 'Q': 20, 'R': 30}\nx = D.popitem()\nprint(x, len(D))",
    options: ["('P', 10) 2", "('R', 30) 2", "30 2", "TypeError"],
    correct: 1,
    exp: "popitem() removes the last-inserted item (LIFO) and returns a 2-tuple ('R', 30)."
  },
  {
    id: 8,
    category: "pop Missing Arg",
    q: "What exception occurs on executing: `{'a': 1}.pop()`?",
    options: ["KeyError", "IndexError", "TypeError", "ValueError"],
    correct: 2,
    exp: "Dict pop() requires at least 1 argument (the key to delete), raising TypeError if called with none."
  },
  {
    id: 9,
    category: "Membership Trap",
    q: "What is printed by:\nD = {'Ananya': 98, 'Rohan': 92}\nprint('Ananya' in D, 98 in D)",
    options: ["True True", "True False", "False True", "False False"],
    correct: 1,
    exp: "in D checks KEYS only, never values (use 98 in D.values() to check values)."
  },
  {
    id: 10,
    category: "Dynamic Views",
    q: "Predict output:\nD = {'x': 1}\nv = D.values()\nD['y'] = 2\nprint(len(v))",
    options: ["1", "2", "RuntimeError", "0"],
    correct: 1,
    exp: "dict_values() is a live dynamic view reflecting subsequent insertions immediately."
  },
  {
    id: 11,
    category: "setdefault()",
    q: "Predict output:\nD = {'CS': 90}\na = D.setdefault('CS', 50)\nb = D.setdefault('Math', 80)\nprint(a, b, len(D))",
    options: ["50 80 2", "90 80 2", "90 None 1", "90 80 1"],
    correct: 1,
    exp: "Existing key 'CS' stays 90; absent key 'Math' inserts 80 into D -> len(D) is 2."
  },
  {
    id: 12,
    category: "Built-ins on Keys",
    q: "What is printed by:\nD = {10: 5, 20: 15}\nprint(sum(D), max(D))",
    options: ["20 15", "30 20", "20 20", "30 15"],
    correct: 1,
    exp: "Both sum(D) and max(D) iterate over KEYS (10 + 20 = 30; max key is 20)."
  },
  {
    id: 13,
    category: "Loop Mutation Bug",
    q: "What exception triggers on for k in D: del D[k] when `D = {'a': 1}`?",
    options: ["KeyError", "RuntimeError", "IndexError", "ValueError"],
    correct: 1,
    exp: "Changing dictionary size during active iteration raises RuntimeError: dictionary changed size during iteration."
  },
  {
    id: 14,
    category: "Dict Equality",
    q: "Evaluate: `{'a': 1, 'b': 2} == {'b': 2, 'a': 1}`",
    options: ["False", "True", "TypeError", "None"],
    correct: 1,
    exp: "Dictionary equality checks identical key-value pairs regardless of insertion order."
  },
  {
    id: 15,
    category: "Nested Dictionaries",
    q: "Given `db = {101: {'name': 'Asha'}}, safely look up roll 999's 'name'` without KeyError:",
    options: [
      "db[999].get('name', 'N/A')",
      "db.get(999, {}).get('name', 'N/A')",
      "db.get('name', 999)",
      "db.pop(999)"
    ],
    correct: 1,
    exp: "`db.get(999, {}) prevents KeyError and supplies an empty dict {} for the second .get('name', 'N/A')`."
  }
];

export default function Topic14() {
  const [drillIdx, setDrillIdx] = useState(0);
  const [guess, setGuess] = useState("");
  const [drillFeedback, setDrillFeedback] = useState(null);

  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const cur = DICT_DRILLS[drillIdx];

  const checkDrill = () => {
    const clean = guess.trim().replace(/^['"]|['"]$/g, "");
    if (clean === cur.expected) {
      setDrillFeedback({ ok: true, msg: `Correct! Output is ${cur.expected}` });
    } else {
      setDrillFeedback({
        ok: false,
        msg: `Not quite. Expected output: ${cur.expected}`
      });
    }
  };

  const nextDrill = () => {
    setDrillIdx((i) => (i + 1) % DICT_DRILLS.length);
    setGuess("");
    setDrillFeedback(null);
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const totalScore = EXAM_QUESTIONS.reduce(
    (acc, q) => (selectedAnswers[q.id] === q.correct ? acc + 1 : acc),
    0
  );
  const percentage = Math.round((totalScore / EXAM_QUESTIONS.length) * 100);

  const gradeInfo =
    percentage >= 90
      ? { grade: "A1 (Board Topper)", color: "text-emerald-300 border-emerald-500/40 bg-emerald-500/15" }
      : percentage >= 75
      ? { grade: "A2 (Strong Distinction)", color: "text-sky-300 border-sky-500/40 bg-sky-500/15" }
      : percentage >= 60
      ? { grade: "B1 (Good — Review Traps)", color: "text-amber-300 border-amber-500/40 bg-amber-500/15" }
      : { grade: "Needs Practice — Revisit Topics 4, 7 & 9", color: "text-rose-300 border-rose-500/40 bg-rose-500/15" };

  return (
    <div className="dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-slate-900 via-sky-950/50 to-slate-900 border border-sky-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 bg-sky-500/15 text-sky-300 border border-sky-500/30 text-xs font-bold rounded-full uppercase tracking-wider">
              Module 005_004 · Topic 14
            </span>
            <span className="px-3 py-1 bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold rounded-full">
              Interactive Practice &amp; CBSE Graded Mock Test
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Practice Your Skill Here: Dictionary Output Lab &amp; 15-Question CBSE Exam
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-4xl">
            Predict exact outputs across tricky dictionary operations (`get`, `max`, `setdefault`, `in`), study nested topper aggregation, and score yourself on 15 CBSE CS (083) board MCQs.
          </p>
        </div>

        {/* SECTION 1: INTERACTIVE DICTIONARY OUTPUT DRILL */}
        <div className="bg-slate-900/90 border border-sky-500/30 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sky-300 font-bold text-base">
              <Zap size={18} className="text-amber-400" />
              Interactive Drill {drillIdx + 1}/{DICT_DRILLS.length}: Predict Exact Console Output
            </div>
            <button
              onClick={nextDrill}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700"
            >
              Next Challenge →
            </button>
          </div>

          <pre className="bg-slate-950 rounded-xl p-4 border border-slate-800 font-mono text-sm text-emerald-300 whitespace-pre-wrap">
            {cur.code}
          </pre>

          <div className="flex flex-wrap gap-3 items-center">
            <input
              type="text"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              placeholder="Type exact printed output (e.g. 99 or True)"
              className="flex-1 min-w-[240px] px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm font-mono text-white focus:border-sky-500 outline-none"
            />
            <button
              onClick={checkDrill}
              className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold shadow-lg shadow-sky-600/20"
            >
              Verify Output
            </button>
          </div>

          <div className="text-xs text-slate-400">
            <span className="font-semibold text-slate-300">Hint:</span> {cur.hint}
          </div>

          {drillFeedback && (
            <div
              className={`p-3 rounded-xl border text-xs font-mono flex items-center gap-2 ${
                drillFeedback.ok
                  ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-300"
                  : "bg-rose-950/40 border-rose-500/40 text-rose-300"
              }`}
            >
              {drillFeedback.ok ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
              <span>{drillFeedback.msg}</span>
            </div>
          )}
        </div>

        {/* SECTION 2: PRACTICAL PROGRAMMING LAB */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <Terminal size={19} className="text-emerald-400" />
            CBSE 4-Mark Practical Task: Merging Subject Marks &amp; Finding Subject Toppers
          </div>
          <PythonCodeBlock
            title="practice_dict_analytics.py"
            code={`# Store student totals in a nested dictionary and find topper
records = {
    101: {"name": "Ananya", "CS": 96, "Math": 94},
    102: {"name": "Rohan",  "CS": 99, "Math": 88},
    103: {"name": "Kabir",  "CS": 91, "Math": 97},
}

totals = {info["name"]: info["CS"] + info["Math"] for info in records.values()}
print("Student Totals:", totals)
best_student = max(totals, key=totals.get)
print("Overall Topper:", best_student, "with", totals[best_student], "marks")`}
          />
        </div>

        {/* SECTION 3: 15-QUESTION GRADED MOCK EXAM */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Trophy size={20} className="text-amber-400" />
                CBSE Class 11 CS (083) Python Dictionaries Assessment (15 Marks)
              </h2>
              <p className="text-xs text-slate-400">
                Attempt all 15 questions ({answeredCount}/15 answered), then submit to check score &amp; board explanations.
              </p>
            </div>
            {showResults && (
              <div className={`px-4 py-2 rounded-xl border text-xs font-extrabold ${gradeInfo.color}`}>
                Score: {totalScore} / {EXAM_QUESTIONS.length} ({percentage}%) — {gradeInfo.grade}
              </div>
            )}
          </div>

          <div className="space-y-4">
            {EXAM_QUESTIONS.map((q) => {
              const userChoice = selectedAnswers[q.id];
              return (
                <div key={q.id} className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30">
                      Q{q.id} · {q.category}
                    </span>
                    {showResults && (
                      userChoice === q.correct ? (
                        <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 size={14} /> +1 Mark
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-rose-400 flex items-center gap-1">
                          <XCircle size={14} /> 0 Marks
                        </span>
                      )
                    )}
                  </div>

                  <pre className="text-sm text-white font-mono whitespace-pre-wrap leading-relaxed">{q.q}</pre>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, oIdx) => {
                      const isChosen = userChoice === oIdx;
                      let btnCls = "border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600";
                      if (showResults) {
                        if (oIdx === q.correct) btnCls = "border-emerald-500 bg-emerald-500/20 text-emerald-200 font-bold";
                        else if (isChosen) btnCls = "border-rose-500 bg-rose-500/20 text-rose-200";
                      } else if (isChosen) {
                        btnCls = "border-sky-500 bg-sky-500/20 text-sky-200 font-bold";
                      }
                      return (
                        <button
                          key={oIdx}
                          disabled={showResults}
                          onClick={() => setSelectedAnswers((p) => ({ ...p, [q.id]: oIdx }))}
                          className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-mono transition ${btnCls}`}
                        >
                          {String.fromCharCode(65 + oIdx)}. {opt}
                        </button>
                      );
                    })}
                  </div>

                  {showResults && (
                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                      <span className="font-bold text-emerald-400">CBSE Tracing Explanation: </span>
                      {q.exp}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {!showResults ? (
              <button
                onClick={() => setShowResults(true)}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-lg shadow-emerald-600/25"
              >
                <Award size={18} /> Submit Assessment ({answeredCount}/15 Answered)
              </button>
            ) : (
              <button
                onClick={() => {
                  setShowResults(false);
                  setSelectedAnswers({});
                }}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-sm font-bold border border-slate-700"
              >
                <RotateCcw size={17} /> Retake Assessment
              </button>
            )}
          </div>
        </div>

        <Teacher />
      </div>
    </div>
  );
}
