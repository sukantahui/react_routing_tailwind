import React, { useState } from "react";
import {
  Zap, Award, CheckCircle2, XCircle, RotateCcw, Terminal, Trophy
} from "lucide-react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import PythonCodeBlock from "../../../../../common/PythonCodeBlock";
import { evalPythonTupleSlice, formatPyTuple } from "./TupleInteractiveWidgets";

const SLICE_CHALLENGES = [
  { id: 1, arr: [10, 20, 30, 40, 50], start: 1, stop: 4, step: 2, hint: "Indices 1 and 3 returned as a tuple (stop 4 excluded)." },
  { id: 2, arr: [10, 20, 30], start: 1, stop: 2, step: 1, hint: "Single-element slice! Remember trailing comma: (20,)" },
  { id: 3, arr: [5, 10, 15, 20], start: null, stop: null, step: -1, hint: "Reverse entire tuple." },
  { id: 4, arr: [2, 4, 6, 8, 10], start: -2, stop: null, step: 1, hint: "Starts at -2 (8) through end." },
  { id: 5, arr: [1, 2, 3, 4], start: 1, stop: 3, step: -1, hint: "Step -1 with start < stop returns empty tuple ()." }
];

const EXAM_QUESTIONS = [
  {
    id: 1,
    category: "Comma Rule",
    q: "What is printed by:\nx = ('AI')\ny = ('AI',)\nprint(type(x).__name__, type(y).__name__)",
    options: ["tuple tuple", "str tuple", "str str", "tuple str"],
    correct: 1,
    exp: "Without trailing comma, ('AI') is simply string 'AI'. Adding the comma creates 1-element tuple ('AI',)."
  },
  {
    id: 2,
    category: "Empty Tuple",
    q: "Which of the following does NOT create a valid empty tuple?",
    options: ["t = ()", "t = tuple()", "t = (,)", "t = tuple([])"],
    correct: 2,
    exp: "`(,)` is a SyntaxError! Empty tuples require `()` or `tuple()`."
  },
  {
    id: 3,
    category: "Single-Item Slice",
    q: "Given T = (10, 20, 30), what is the output of print(T[1:2])?",
    options: ["20", "(20)", "(20,)", "[20]"],
    correct: 2,
    exp: "Slicing a tuple ALWAYS returns a tuple; a 1-element tuple displays with a trailing comma `(20,)`."
  },
  {
    id: 4,
    category: "Nested Mutable",
    q: "Predict the exact output:\nT = (10, [20, 30])\nT[1].append(40)\nprint(T)",
    options: ["TypeError", "(10, [20, 30, 40])", "(10, 20, 30, 40)", "(10, [40, 20, 30])"],
    correct: 1,
    exp: "Slot T[1] remains bound to the same list object while that inner list mutates via .append(40)."
  },
  {
    id: 5,
    category: "Immutability Error",
    q: "Which line raises TypeError on `T = (10, [20, 30])`?",
    options: ["T[1][0] = 99", "T[1].pop()", "T[1] = [99]", "len(T)"],
    correct: 2,
    exp: "Assigning directly to tuple index T[1] = ... violates tuple immutability (TypeError)."
  },
  {
    id: 6,
    category: "Operators +=",
    q: "Predict output:\na = (1, 2); b = a\na += (3,)\nprint(a, b)",
    options: ["(1, 2, 3) (1, 2, 3)", "(1, 2, 3) (1, 2)", "TypeError", "(1, 2, 3) None"],
    correct: 1,
    exp: "Unlike lists, tuple += creates a NEW tuple and rebinds `a`, leaving alias `b` pointing to `(1, 2)`."
  },
  {
    id: 7,
    category: "Parentheses Multiply",
    q: "Evaluate: print((4) * 3, (4,) * 3)",
    options: ["(4, 4, 4) (4, 4, 4)", "12 (4, 4, 4)", "12 12", "TypeError"],
    correct: 1,
    exp: "(4) * 3 is integer math 12; (4,) * 3 is tuple replication -> (4, 4, 4)."
  },
  {
    id: 8,
    category: "Membership",
    q: "What is printed by: print(2 in (1, (2, 3), 4))?",
    options: ["True", "False", "TypeError", "None"],
    correct: 1,
    exp: "`in` checks direct top-level items: `(2, 3)` is in the tuple, NOT `2`."
  },
  {
    id: 9,
    category: "Tuple Methods",
    q: "Which statement causes AttributeError when `T = (3, 1, 2)`?",
    options: ["T.count(1)", "T.index(2)", "T.sort()", "sorted(T)"],
    correct: 2,
    exp: "Tuples have no in-place `.sort()` method (only `.count()` and `.index()`)."
  },
  {
    id: 10,
    category: "sorted() Return Type",
    q: "What is printed by: T = (5, 1, 3); print(type(sorted(T)).__name__)",
    options: ["tuple", "list", "set", "NoneType"],
    correct: 1,
    exp: "Built-in sorted() always returns a new `list`, never a tuple."
  },
  {
    id: 11,
    category: "Unpacking",
    q: "Trace:\na, b = 10, 20\na, b = b, a + b\nprint(a, b)",
    options: ["20 40", "20 30", "10 30", "ValueError"],
    correct: 1,
    exp: "Right side (b, a+b) evaluates to (20, 30) using old values before assigning a=20, b=30."
  },
  {
    id: 12,
    category: "Extended Unpacking",
    q: "What is stored in `mid` by `first, *mid, last = (10, 20, 30, 40)`?",
    options: ["(20, 30)", "[20, 30]", "20", "SyntaxError"],
    correct: 1,
    exp: "Starred unpacking target `*mid` ALWAYS collects leftover items into a `list` `[20, 30]`."
  },
  {
    id: 13,
    category: "Function Multi-Return",
    q: "What does `q, r = divmod(22, 6)` assign to `q` and `r`?",
    options: ["q=3, r=4", "q=4, r=3", "q=3.6, r=0", "TypeError"],
    correct: 0,
    exp: "divmod(22, 6) returns tuple `(22 // 6, 22 % 6) = (3, 4)`."
  },
  {
    id: 14,
    category: "Type Conversion",
    q: "What does `list(((1, 2), (3, 4)))` return?",
    options: ["[[1, 2], [3, 4]]", "[(1, 2), (3, 4)]", "[1, 2, 3, 4]", "TypeError"],
    correct: 1,
    exp: "list() converts ONLY the outer tuple container; inner tuples remain tuples."
  },
  {
    id: 15,
    category: "Hashability & Keys",
    q: "Which of the following is a VALID Python dictionary key?",
    options: ["[10, 20]", "(10, [20])", "(10, 20)", "{10, 20}"],
    correct: 2,
    exp: "Only deeply immutable tuples containing hashable elements like `(10, 20)` are valid dictionary keys."
  }
];

export default function Topic12() {
  const [drillIdx, setDrillIdx] = useState(0);
  const [guess, setGuess] = useState("");
  const [drillFeedback, setDrillFeedback] = useState(null);

  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const currentDrill = SLICE_CHALLENGES[drillIdx];
  const expectedSliceArr = evalPythonTupleSlice(
    currentDrill.arr,
    currentDrill.start,
    currentDrill.stop,
    currentDrill.step
  ).out;
  const expectedText = formatPyTuple(expectedSliceArr);

  const checkDrill = () => {
    const clean = (s) => s.replace(/\s+/g, "");
    if (clean(guess) === clean(expectedText)) {
      setDrillFeedback({ ok: true, msg: `Correct! Output is ${expectedText}` });
    } else {
      setDrillFeedback({
        ok: false,
        msg: `Not quite. Exact output is ${expectedText} (remember parentheses and trailing comma on 1-tuples!).`
      });
    }
  };

  const nextDrill = () => {
    setDrillIdx((i) => (i + 1) % SLICE_CHALLENGES.length);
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
      ? { grade: "B1 (Good — Review Comma & Mutability Traps)", color: "text-amber-300 border-amber-500/40 bg-amber-500/15" }
      : { grade: "Needs Practice — Revisit Topics 1, 3 & 7", color: "text-rose-300 border-rose-500/40 bg-rose-500/15" };

  return (
    <div className="dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-slate-900 via-sky-950/50 to-slate-900 border border-sky-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 bg-sky-500/15 text-sky-300 border border-sky-500/30 text-xs font-bold rounded-full uppercase tracking-wider">
              Module 005_003 · Topic 12
            </span>
            <span className="px-3 py-1 bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold rounded-full">
              Interactive Practice &amp; CBSE Graded Mock Test
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Practice Your Skill Here: Tuple Slice Lab &amp; 15-Question CBSE Exam
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-4xl">
            Practice exact tuple slice predictions (including 1-element trailing-comma outputs!), inspect function multi-return tuples, and take the 15-mark CBSE assessment.
          </p>
        </div>

        {/* SECTION 1: INTERACTIVE TUPLE SLICE PREDICTOR */}
        <div className="bg-slate-900/90 border border-sky-500/30 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sky-300 font-bold text-base">
              <Zap size={18} className="text-amber-400" />
              Interactive Drill {drillIdx + 1}/{SLICE_CHALLENGES.length}: Predict Exact Tuple Output
            </div>
            <button
              onClick={nextDrill}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700"
            >
              Next Challenge →
            </button>
          </div>

          <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 font-mono text-sm space-y-1">
            <div>
              <span className="text-slate-400">T = </span>
              <span className="text-emerald-300">({currentDrill.arr.join(", ")})</span>
            </div>
            <div>
              <span className="text-sky-400">print</span>(T[
              <span className="text-amber-300">{currentDrill.start === null ? "" : currentDrill.start}</span>:
              <span className="text-amber-300">{currentDrill.stop === null ? "" : currentDrill.stop}</span>:
              <span className="text-purple-300">{currentDrill.step}</span>])
            </div>
          </div>

          <div className="flex flex-wrap gap-3 items-center">
            <input
              type="text"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              placeholder="Type exact tuple e.g. (20, 40) or (20,)"
              className="flex-1 min-w-[240px] px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm font-mono text-white focus:border-sky-500 outline-none"
            />
            <button
              onClick={checkDrill}
              className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold shadow-lg shadow-sky-600/20"
            >
              Verify Tuple
            </button>
          </div>

          <div className="text-xs text-slate-400">
            <span className="font-semibold text-slate-300">Hint:</span> {currentDrill.hint}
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
            CBSE Practical Lab Task: Topper Finder via Tuple Unpacking &amp; Multi-Return
          </div>
          <PythonCodeBlock
            title="practice_tuple_records.py"
            code={`def topper_stats(records):
    # Each element in records is (name, marks)
    best_name, best_marks = records[0]
    total = 0
    for name, marks in records:
        total += marks
        if marks > best_marks:
            best_name, best_marks = name, marks
    return best_name, best_marks, round(total / len(records), 2)

batch = (("Ananya", 96), ("Rohan", 91), ("Kabir", 98), ("Meera", 94))
topper, score, avg = topper_stats(batch)
print(f"Topper: {topper} ({score}) | Class Avg: {avg}")`}
          />
        </div>

        {/* SECTION 3: 15-QUESTION GRADED MOCK EXAM */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Trophy size={20} className="text-amber-400" />
                CBSE Class 11 CS (083) Python Tuples Assessment (15 Marks)
              </h2>
              <p className="text-xs text-slate-400">
                Attempt all 15 questions ({answeredCount}/15 answered), then submit to check score &amp; CBSE tracing explanations.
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
