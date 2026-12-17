import React, { useState } from "react";
import {
  Zap, Award, CheckCircle2, XCircle, RotateCcw, Terminal, Trophy
} from "lucide-react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import PythonCodeBlock from "../../../../../common/PythonCodeBlock";
import { evalPythonListSlice } from "./ListInteractiveWidgets";

const SLICE_CHALLENGES = [
  { id: 1, arr: [10, 20, 30, 40, 50, 60], start: 1, stop: 5, step: 2, hint: "Indices 1 and 3 (stop 5 is excluded)." },
  { id: 2, arr: [10, 20, 30, 40], start: null, stop: null, step: -1, hint: "Full reverse list with step -1." },
  { id: 3, arr: [5, 10, 15, 20, 25], start: -3, stop: null, step: 1, hint: "Starts at index -3 (15) to end." },
  { id: 4, arr: [10, 20, 30, 40, 50], start: 4, stop: 1, step: -1, hint: "Walk backwards from index 4 down to index 2." },
  { id: 5, arr: [1, 2, 3, 4], start: 1, stop: 3, step: -1, hint: "Negative step with start < stop returns empty list []." }
];

const EXAM_QUESTIONS = [
  {
    id: 1,
    category: "Nested Length",
    q: "What is the exact output of: L = [10, [20, 30, 40], 50]; print(len(L), L[1][2])",
    options: ["5 40", "3 40", "3 30", "5 30"],
    correct: 1,
    exp: "Nested list [20, 30, 40] counts as ONE element at index 1, so len(L) is 3 and L[1][2] is 40."
  },
  {
    id: 2,
    category: "2D Creation Trap",
    q: "Predict the output:\nM = [[0] * 2] * 3\nM[0][1] = 8\nprint(M)",
    options: ["[[0, 8], [0, 0], [0, 0]]", "[[0, 8], [0, 8], [0, 8]]", "[[8, 0], [8, 0], [8, 0]]", "TypeError"],
    correct: 1,
    exp: "* on nested lists replicates the SAME inner list reference across all 3 rows, so M[0][1] = 8 appears in every row!"
  },
  {
    id: 3,
    category: "Slicing vs Indexing",
    q: "For L = [10, 20, 30, 40], what are the types of L[1] and L[1:2] respectively?",
    options: ["int and int", "int and list", "list and list", "tuple and list"],
    correct: 1,
    exp: "L[1] returns the integer 20, whereas slicing L[1:2] ALWAYS returns a list ([20])."
  },
  {
    id: 4,
    category: "Slice Replacement",
    q: "Predict output:\nL = [10, 20, 30, 40]\nL[1:3] = [99]\nprint(L)",
    options: ["[10, 99, 30, 40]", "[10, 99, 40]", "[10, [99], 40]", "ValueError"],
    correct: 1,
    exp: "Contiguous slice assignment replaces elements at indices 1..2 ([20, 30]) with [99], shrinking L to [10, 99, 40]."
  },
  {
    id: 5,
    category: "Aliasing & +=",
    q: "Predict the exact output:\nA = [1, 2]; B = A\nA += [3]\nprint(B)",
    options: ["[1, 2]", "[1, 2, 3]", "None", "TypeError"],
    correct: 1,
    exp: "+= on a list mutates in-place, so alias B (pointing to the exact same object) prints [1, 2, 3]."
  },
  {
    id: 6,
    category: "Comparison",
    q: "What does print([1, 20] > [1, 3, 9], [2] in [1, [2], 3]) output?",
    options: ["False False", "True True", "False True", "True False"],
    correct: 1,
    exp: "At index 1, 20 > 3 decides True regardless of length. [2] is the top-level element at index 1 -> True."
  },
  {
    id: 7,
    category: "Loop Mutation Bug",
    q: "Trace:\nL = [2, 4, 6]\nfor x in L:\n    x = x + 1\nprint(L)",
    options: ["[3, 5, 7]", "[2, 4, 6]", "[3, 4, 6]", "None"],
    correct: 1,
    exp: "Reassigning loop variable x never modifies L's internal slots; use L[i] = L[i] + 1 via index loop."
  },
  {
    id: 8,
    category: "append vs extend",
    q: "What is printed by:\nL = [1, 2]\nL.append([3, 4])\nL.extend('AB')\nprint(len(L))",
    options: ["4", "5", "6", "TypeError"],
    correct: 1,
    exp: "append([3, 4]) adds 1 nested list -> [1, 2, [3, 4]] (len 3). extend('AB') unpacks 'A' and 'B' -> len 5."
  },
  {
    id: 9,
    category: "Removing Elements",
    q: "Predict output:\nL = [10, 20, 30, 20]\na = L.pop(1)\nb = L.remove(20)\nprint(a, b, L)",
    options: ["20 20 [10, 30]", "20 None [10, 30]", "10 None [30]", "20 None [10, 20, 30]"],
    correct: 1,
    exp: "pop(1) returns 20 leaving [10, 30, 20]. remove(20) deletes remaining 20 and returns None -> [10, 30]."
  },
  {
    id: 10,
    category: "sort() vs sorted()",
    q: "What does executing the code below print?\nL = [4, 2, 7]\nprint(L.sort(), sorted(L))",
    options: ["[2, 4, 7] [2, 4, 7]", "None [2, 4, 7]", "[2, 4, 7] None", "None None"],
    correct: 1,
    exp: "L.sort() mutates L in-place and returns None; then sorted(L) returns [2, 4, 7]."
  },
  {
    id: 11,
    category: "List Search Trap",
    q: "Which expression raises an error when L = [10, 20, 30]?",
    options: ["L.count(99)", "L.index(20)", "L.find(20)", "L.insert(99, 40)"],
    correct: 2,
    exp: "Lists have NO .find() method (AttributeError). All other three execute cleanly without errors."
  },
  {
    id: 12,
    category: "Shallow vs Deep Copy",
    q: "Predict:\nimport copy\nA = [[1, 2], [3, 4]]\nB = A.copy()\nB[1][0] = 88\nprint(A[1][0], A is B)",
    options: ["3 False", "88 False", "88 True", "3 True"],
    correct: 1,
    exp: "A.copy() makes a shallow copy: A is B is False (outer copy), yet inner list A[1] is shared with B[1], so A[1][0] becomes 88."
  },
  {
    id: 13,
    category: "Built-ins",
    q: "What happens on executing: sum(['1', '2', '3'])?",
    options: ["'123'", "6", "TypeError", "ValueError"],
    correct: 2,
    exp: "Built-in sum() supports numeric items only and raises TypeError on strings (use ''.join() instead)."
  },
  {
    id: 14,
    category: "Linear Search Bug",
    q: "In `for i in range(len(L)): if L[i] == k: return i; else: return -1`, what does it return for `L=[5, 8, 9], k=9`?",
    options: ["2", "0", "-1", "None"],
    correct: 2,
    exp: "Putting `else: return -1` inside the loop exits immediately on iteration i=0 since 5 != 9!"
  },
  {
    id: 15,
    category: "Adjacent Swap",
    q: "For odd-length L = [1, 2, 3, 4, 5], which loop safely swaps adjacent pairs -> [2, 1, 4, 3, 5]?",
    options: ["range(0, len(L), 2)", "range(0, len(L)-1, 2)", "range(1, len(L), 2)", "range(len(L)-1, 0, -1)"],
    correct: 1,
    exp: "Stopping before len(L)-1 prevents i=4 from accessing out-of-range L[5]."
  }
];

export default function Topic14() {
  const [drillIdx, setDrillIdx] = useState(0);
  const [guess, setGuess] = useState("");
  const [drillFeedback, setDrillFeedback] = useState(null);

  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const currentDrill = SLICE_CHALLENGES[drillIdx];
  const expectedSliceArr = evalPythonListSlice(
    currentDrill.arr,
    currentDrill.start,
    currentDrill.stop,
    currentDrill.step
  ).out;
  const expectedText = `[${expectedSliceArr.join(", ")}]`;

  const checkDrill = () => {
    const normalize = (txt) => txt.replace(/\s+/g, "").replace(/^\[|\]$/g, "");
    const expectedNorm = expectedSliceArr.join(",");
    if (normalize(guess) === expectedNorm) {
      setDrillFeedback({ ok: true, msg: `Correct! Output is ${expectedText}` });
    } else {
      setDrillFeedback({
        ok: false,
        msg: `Not quite. Exact output is ${expectedText} (enter comma-separated items, e.g., 20, 40 or []).`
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
      ? { grade: "B1 (Good — Review Traps)", color: "text-amber-300 border-amber-500/40 bg-amber-500/15" }
      : { grade: "Needs Practice — Revisit Topics 3, 6 & 10", color: "text-rose-300 border-rose-500/40 bg-rose-500/15" };

  return (
    <div className="dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-slate-900 via-sky-950/50 to-slate-900 border border-sky-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 bg-sky-500/15 text-sky-300 border border-sky-500/30 text-xs font-bold rounded-full uppercase tracking-wider">
              Module 005_002 · Topic 14
            </span>
            <span className="px-3 py-1 bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold rounded-full">
              Interactive Practice &amp; CBSE Graded Mock Test
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Practice Your Skill Here: List Slicing Lab &amp; 15-Question CBSE Exam
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-4xl">
            Predict Python sub-list slices live, review the 2D matrix &amp; second-max CBSE practical solution, and score your command over Python lists across 15 exam-standard questions.
          </p>
        </div>

        {/* SECTION 1: INTERACTIVE LIST SLICE PREDICTOR */}
        <div className="bg-slate-900/90 border border-sky-500/30 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sky-300 font-bold text-base">
              <Zap size={18} className="text-amber-400" />
              Interactive Drill {drillIdx + 1}/{SLICE_CHALLENGES.length}: Predict the Sub-List Slice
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
              <span className="text-slate-400">L = </span>
              <span className="text-emerald-300">[{currentDrill.arr.join(", ")}]</span>
            </div>
            <div>
              <span className="text-sky-400">print</span>(L[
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
              placeholder="e.g. [20, 40] or 20, 40 (or [] if empty)"
              className="flex-1 min-w-[240px] px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm font-mono text-white focus:border-sky-500 outline-none"
            />
            <button
              onClick={checkDrill}
              className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold shadow-lg shadow-sky-600/20"
            >
              Verify Sub-List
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
            CBSE 4-Mark Practical Task: Matrix Row/Column Sums &amp; Distinct 2nd Largest
          </div>
          <PythonCodeBlock
            title="practice_list_matrix_lab.py"
            code={`# Given a 2D matrix, compute each row's sum & column's sum cleanly
M = [
    [10, 20, 30],
    [40, 50, 60]
]
for r_idx, row in enumerate(M):
    print(f"Row {r_idx} sum =", sum(row))

for c_idx in range(len(M[0])):
    col_sum = sum(M[r][c_idx] for r in range(len(M)))
    print(f"Col {c_idx} sum =", col_sum)`}
          />
        </div>

        {/* SECTION 3: 15-QUESTION GRADED MOCK EXAM */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Trophy size={20} className="text-amber-400" />
                CBSE Class 11 CS (083) Python Lists Assessment (15 Marks)
              </h2>
              <p className="text-xs text-slate-400">
                Attempt all 15 questions ({answeredCount}/15 answered), then submit to check score &amp; board tracing notes.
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
