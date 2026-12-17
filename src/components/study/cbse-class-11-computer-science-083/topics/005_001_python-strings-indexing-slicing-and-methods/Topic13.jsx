import React, { useState } from "react";
import {
  Zap, Award, CheckCircle2, XCircle, RotateCcw, Sparkles, Terminal, Trophy
} from "lucide-react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import PythonCodeBlock from "../../../../../common/PythonCodeBlock";
import { evalPythonSlice } from "./StringInteractiveWidgets";

const SLICE_CHALLENGES = [
  { id: 1, str: "COMPUTER", start: 1, stop: 6, step: 2, hint: "Step +2 starting at index 1 ('O'), stopping before 6." },
  { id: 2, str: "PYTHON", start: null, stop: null, step: -1, hint: "Full reverse with step -1." },
  { id: 3, str: "INFORMATICS", start: -4, stop: null, step: 1, hint: "Negative start -4 through end of string." },
  { id: 4, str: "CBSE2027", start: 5, stop: 1, step: -1, hint: "Start at index 5 ('0'), walk backward down to index 2." },
  { id: 5, str: "PROGRAM", start: 2, stop: 5, step: -1, hint: "Check if start < stop when step is negative!" }
];

const EXAM_QUESTIONS = [
  {
    id: 1,
    category: "Escapes & Length",
    q: "What is the exact output of: print(len(\"Hi\\nBy\\\\0\"))?",
    options: ["6", "7", "8", "9"],
    correct: 1,
    exp: "Characters: 'H'(1), 'i'(2), '\\n'(3), 'B'(4), 'y'(5), '\\\\'(6), '0'(7). Total length = 7."
  },
  {
    id: 2,
    category: "Raw Strings",
    q: "Which statement causes a SyntaxError in Python?",
    options: ["r\"C:\\new\\text\"", "r\"Hello\\n\"", "r\"C:\\dir\\\"", "r\"\""],
    correct: 2,
    exp: "Even a raw string cannot end with an odd number of trailing backslashes (r\"C:\\dir\\\") because \\\" escapes the closing quote."
  },
  {
    id: 3,
    category: "Indexing",
    q: "Given s = \"PYTHON\", which negative index accesses the same character as s[2]?",
    options: ["s[-2]", "s[-3]", "s[-4]", "s[-5]"],
    correct: 2,
    exp: "Forward index 2 ('T') has negative index 2 - len(s) = 2 - 6 = -4."
  },
  {
    id: 4,
    category: "Immutability",
    q: "What is the output of:\ns = \"python\"\ns.upper()\nprint(s)",
    options: ["PYTHON", "Python", "python", "TypeError"],
    correct: 2,
    exp: "String methods never mutate in place. Since s.upper() is not assigned back, s remains 'python'."
  },
  {
    id: 5,
    category: "Immutability",
    q: "Which exception is raised by executing s[1] = 'X' on s = \"abc\"?",
    options: ["IndexError", "ValueError", "TypeError", "KeyError"],
    correct: 2,
    exp: "Strings are immutable, raising TypeError: 'str' object does not support item assignment."
  },
  {
    id: 6,
    category: "Slicing",
    q: "What does \"SCIENCE\"[1:6:2] evaluate to?",
    options: ["'CEC'", "'CIE'", "'SINE'", "'CE'"],
    correct: 0,
    exp: "Indices 1('C'), 3('E'), 5('C') yield 'CEC' (stop index 6 is excluded)."
  },
  {
    id: 7,
    category: "Slicing",
    q: "What does \"EXAM\"[1:3:-1] return?",
    options: ["'AX'", "'XA'", "'' (empty string)", "IndexError"],
    correct: 2,
    exp: "When step is -1, start (1) must be greater than stop (3) to yield characters; otherwise slicing silently returns ''."
  },
  {
    id: 8,
    category: "Operators",
    q: "Evaluate: print(\"Apple\" < \"apple\", \"9\" > \"10\")",
    options: ["False True", "True True", "True False", "False False"],
    correct: 1,
    exp: "ord('A')=65 < ord('a')=97 -> True. Comparing '9' vs '10' checks '9'(57) > '1'(49) -> True!"
  },
  {
    id: 9,
    category: "Replication",
    q: "What does \"CS\" * -2 evaluate to?",
    options: ["'SCSC'", "'' (empty string)", "ValueError", "TypeError"],
    correct: 1,
    exp: "Multiplying any string by 0 or a negative integer produces the empty string ''."
  },
  {
    id: 10,
    category: "Case Methods",
    q: "Find the output of: print(\"pyTHON\".capitalize(), \"|\", \"don't 2pm\".title())",
    options: ["Python | Don't 2pm", "Python | Don'T 2Pm", "PyTHON | Don'T 2Pm", "Python | Don't 2Pm"],
    correct: 1,
    exp: "capitalize() lowercases everything from index 1 onward -> 'Python'. title() treats ' and 2 as word breaks -> \"Don'T 2Pm\"."
  },
  {
    id: 11,
    category: "Search Methods",
    q: "What is printed by:\nprint(\"abababa\".count(\"aba\"), \"hello\".find(\"z\"))",
    options: ["3 -1", "2 -1", "3 ValueError", "2 0"],
    correct: 1,
    exp: "count() counts NON-OVERLAPPING matches: indices 0..2 and 4..6 -> 2. find('z') returns -1 when absent."
  },
  {
    id: 12,
    category: "Classification",
    q: "Which expression returns True?",
    options: ["\"Hello World\".isalpha()", "\"3.14\".isdigit()", "\"\".isspace()", "\"CS11\".isalnum()"],
    correct: 3,
    exp: "Space fails isalpha(), decimal '.' fails isdigit(), empty string returns False for all predicates. Only 'CS11' is strictly alphanumeric."
  },
  {
    id: 13,
    category: "Splitting & Partition",
    q: "What is the output of \"a  b\".split() == \"a  b\".split(\" \")?",
    options: ["True", "False", "TypeError", "ValueError"],
    correct: 1,
    exp: "split() gives ['a', 'b'] while split(' ') gives ['a', '', 'b']—they are NOT equal (False)."
  },
  {
    id: 14,
    category: "Partition & Strip",
    q: "What does \"www.cbse.in\".lstrip(\"w.\") return?",
    options: ["'www.cbse.in'", "'cbse.in'", "'cbse'", "'w.cbse.in'"],
    correct: 1,
    exp: "lstrip('w.') removes any 'w' or '.' characters from the left until hitting 'c' -> 'cbse.in'."
  },
  {
    id: 15,
    category: "Formatting",
    q: "Predict the output of: print(f\"{8:03d}-{94.567:.1f}\")",
    options: ["8-94.6", "008-94.5", "008-94.6", "8.00-94.6"],
    correct: 2,
    exp: ":03d pads integer 8 with zeros to width 3 ('008'); :.1f rounds 94.567 to 1 decimal ('94.6')."
  }
];

export default function Topic13() {
  // Interactive Slice Drill State
  const [drillIdx, setDrillIdx] = useState(0);
  const [guess, setGuess] = useState("");
  const [drillFeedback, setDrillFeedback] = useState(null);

  // Full 15-Question CBSE Assessment State
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const currentDrill = SLICE_CHALLENGES[drillIdx];
  const expectedSlice = evalPythonSlice(
    currentDrill.str,
    currentDrill.start,
    currentDrill.stop,
    currentDrill.step
  ).out;

  const checkDrill = () => {
    const cleanGuess = guess.replace(/^['"]|['"]$/g, "");
    if (cleanGuess === expectedSlice) {
      setDrillFeedback({ ok: true, msg: `Correct! Output is ${JSON.stringify(expectedSlice)}` });
    } else {
      setDrillFeedback({
        ok: false,
        msg: `Not quite. Exact output is ${JSON.stringify(expectedSlice)} (notice case and bounds).`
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
      ? { grade: "B1 (Good — Review Edge Cases)", color: "text-amber-300 border-amber-500/40 bg-amber-500/15" }
      : { grade: "Needs Practice — Revisit Topics 3, 6 & 7", color: "text-rose-300 border-rose-500/40 bg-rose-500/15" };

  return (
    <div className="dark bg-slate-950 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-slate-900 via-sky-950/50 to-slate-900 border border-sky-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 bg-sky-500/15 text-sky-300 border border-sky-500/30 text-xs font-bold rounded-full uppercase tracking-wider">
              Module 005_001 · Topic 13
            </span>
            <span className="px-3 py-1 bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold rounded-full">
              Interactive Practice &amp; CBSE Graded Mock Test
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Practice Your Skill Here: Slice Output Lab &amp; 15-Question CBSE Exam
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-4xl">
            Sharpen output-prediction intuition with live Python slicing challenges, then test your exam readiness across all 12 string topics with instant step-by-step CBSE explanations.
          </p>
        </div>

        {/* SECTION 1: INTERACTIVE SLICE PREDICTOR ARENA */}
        <div className="bg-slate-900/90 border border-sky-500/30 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sky-300 font-bold text-base">
              <Zap size={18} className="text-amber-400" />
              Interactive Drill {drillIdx + 1}/{SLICE_CHALLENGES.length}: Predict the Exact Python Slice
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
              <span className="text-slate-400">s = </span>
              <span className="text-emerald-300">&quot;{currentDrill.str}&quot;</span>
            </div>
            <div>
              <span className="text-sky-400">print</span>(s[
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
              placeholder="Type predicted output (leave blank for empty string)"
              className="flex-1 min-w-[220px] px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm font-mono text-white focus:border-sky-500 outline-none"
            />
            <button
              onClick={checkDrill}
              className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold shadow-lg shadow-sky-600/20"
            >
              Verify Slice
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

        {/* SECTION 2: PRACTICE CODING PROMPT */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <Terminal size={19} className="text-emerald-400" />
            CBSE Practical Lab Task: Vowel-Toggle &amp; Digit-Sum String Transformer
          </div>
          <PythonCodeBlock
            title="practice_string_transformer.py"
            code={`# CBSE 3-Mark Practical Pattern:
# Convert vowels to UPPERCASE, consonants to lowercase, and sum all digits!
def transform_and_sum(s):
    res = ""
    digit_sum = 0
    for ch in s:
        if ch.isalpha():
            if ch.lower() in "aeiou":
                res += ch.upper()
            else:
                res += ch.lower()
        elif ch.isdigit():
            digit_sum += int(ch)
            res += "*"
        else:
            res += ch
    return res, digit_sum

print(transform_and_sum("CBSE Class 11 CS-083!"))`}
          />
        </div>

        {/* SECTION 3: 15-QUESTION GRADED CBSE BOARD MOCK EXAM */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Trophy size={20} className="text-amber-400" />
                CBSE Class 11 CS (083) Python Strings Assessment (15 Marks)
              </h2>
              <p className="text-xs text-slate-400">
                Attempt all 15 questions ({answeredCount}/15 answered), then submit to view your score and full tracing explanations.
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
