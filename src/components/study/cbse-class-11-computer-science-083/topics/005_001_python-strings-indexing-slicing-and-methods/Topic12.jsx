import React, { useState, useEffect } from "react";
import {
  Download, FileText, Printer, CheckCircle2, RotateCcw,
  Award, BookOpen, Sparkles, Terminal
} from "lucide-react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import PythonCodeBlock from "../../../../../common/PythonCodeBlock";

const MASTER_CHECKLIST = [
  { id: "chk0", text: "Escape sequences (\\n, \\t, \\\\) count as 1 character in len(); raw strings r\"...\" ignore escapes" },
  { id: "chk1", text: "Two-way indexing invariant: positive_idx = len(s) + negative_idx (-len(s) <= idx < len(s))" },
  { id: "chk2", text: "Immutability: s[0] = 'X' raises TypeError; methods return NEW strings (s = s.method())" },
  { id: "chk3", text: "Slicing s[start:stop:step] is half-open [start, stop); negative step reverses when start > stop; s[::-1] reverses" },
  { id: "chk4", text: "Operators: * requires int (<=0 returns ''); ASCII compare: ' ' (32) < '0'-'9' (48-57) < 'A'-'Z' (65-90) < 'a'-'z' (97-122)" },
  { id: "chk5", text: "Traversal: 'for ch in s' vs 'for i in range(len(s))' vs reverse 'range(len(s)-1, -1, -1)'" },
  { id: "chk6", text: "Case methods: capitalize() lowercases rest; title() capitalizes after any non-letter (like apostrophe ')" },
  { id: "chk7", text: "Search methods: find() returns -1 vs index() raises ValueError; count() is strictly non-overlapping" },
  { id: "chk8", text: "Classification is*() methods return False on empty \"\" and strictly require ALL chars to qualify" },
  { id: "chk9", text: "strip(chars) peels char set from ends; split() vs split(' '); partition() returns a fixed 3-tuple" },
  { id: "chk10", text: "Formatting: str.format() and f-Strings with :.2f, :04d, :<, :>, :^, and doubled {{ }}" },
  { id: "chk11", text: "NCERT Programs: Vowel/Consonant/Digit/Special counter (nested under isalpha()), two-pointer palindrome, word frequency" }
];

const MASTER_CHEATSHEET_TXT = `CBSE CLASS 11 COMPUTER SCIENCE (083) - UNIT II PYTHON STRINGS
MASTER REVISION & EXAM REFERENCE SHEET (MODULE 005_001)
==================================================================

1. STRING BASICS & ESCAPE SEQUENCES
   - Single '', Double "", Triple '''...''' / """..."""
   - Escapes count as 1 char: len("\\n") == 1, len("\\\\") == 1
   - Raw string r"C:\\new\\test" disables escaping (cannot end with single \\)

2. TWO-WAY INDEXING (Example: s = "PYTHON", len = 6)
   Forward :   0    1    2    3    4    5
   Char    :   P    Y    T    H    O    N
   Backward:  -6   -5   -4   -3   -2   -1
   Rule: positive = len(s) + negative

3. IMMUTABILITY
   - s[0] = 'J'  -> TypeError: 'str' object does not support item assignment
   - del s[0]    -> TypeError
   - Re-bind safely: s = 'J' + s[1:]   (id(s) changes!)
   - Methods ALWAYS return a copy: s = s.upper()

4. SLICING  s[start : stop : step]
   - Stop index is EXCLUDED. Out-of-bounds indices clamp cleanly (no IndexError).
   - step == 0 raises ValueError.
   - s[::-1] reverses string; s[::2] picks indices 0, 2, 4...
   - With negative step, start must be right of stop (else returns '').

5. OPERATORS & ASCII LANDMARKS
   - +  : str + str (str + int -> TypeError)
   - *  : str * int ('Hi'*0 == '', 'Hi'*-2 == '')
   - in / not in : Case-sensitive membership; '' in s is ALWAYS True
   - Comparison (<, >, ==): Lexicographical using ord()
     ' ' = 32 | '0'-'9' = 48-57 | 'A'-'Z' = 65-90 | 'a'-'z' = 97-122

6. CASE CONVERSION METHODS
   - upper(), lower(), swapcase()
   - capitalize() : Only index 0 upper (if letter), ALL rest lower!
   - title()      : Word boundary = any non-alpha ("it's".title() -> "It'S")

7. SEARCH & INSPECTION METHODS
   - find(sub[,s[,e]])  -> lowest idx or -1 (Watch trap: if s.find(x): fails at idx 0!)
   - rfind(sub[,s[,e]]) -> highest POSITIVE idx or -1
   - index(sub[,s[,e]]) -> lowest idx or ValueError
   - count(sub[,s[,e]]) -> NON-OVERLAPPING count ("aaaa".count("aa") == 2)
   - startswith(tup) / endswith(tup) -> True if matches string or tuple

8. CLASSIFICATION PREDICATES (False on empty "")
   - isalnum(), isalpha(), isdigit(), islower(), isupper(), isspace(), istitle()
   - " ".isalpha() -> False | "12.5".isdigit() -> False | "A1".isupper() -> True

9. TRIMMING, SPLITTING, JOINING & FORMATTING
   - strip([chars]) : removes chars SET from both ends ("www.x.com".strip("cmow."))
   - split()        : collapses whitespace -> ['a', 'b']
   - split(' ')     : strict single-space split -> ['a', '', 'b']
   - partition(sep) : ALWAYS returns 3-tuple (head, sep, tail); missing -> (s,'','')
   - sep.join(seq)  : sequence elements MUST all be strings!
   - Formatting     : f"{name:<10} {score:.2f}%"  |  "{:03d}".format(7) -> "007"
`;

const QUICK_SELF_CHECK = [
  {
    q: "1. What does print(len(\"A\\\\B\\tC\"), \"|\", \"aaaa\".count(\"aa\")) output?",
    options: ["7 | 3", "5 | 2", "7 | 2", "6 | 3"],
    correct: 1,
    exp: "Characters: 'A'(1), '\\\\'(2), 'B'(3), '\\t'(4), 'C'(5) -> length 5! Non-overlapping 'aa' in 'aaaa' -> 2."
  },
  {
    q: "2. What is returned by \"it's 3pm\".title()?",
    options: ["\"It's 3pm\"", "\"It'S 3Pm\"", "\"It's 3Pm\"", "\"It'S 3pm\""],
    correct: 1,
    exp: "title() capitalizes the first letter following ANY non-alphabetic character (both apostrophe ' and digit 3)."
  },
  {
    q: "3. Which output comes from \"CBSE_CS\".partition(\"-\")?",
    options: ["['CBSE_CS']", "('CBSE_CS', '-', '')", "('CBSE_CS', '', '')", "ValueError"],
    correct: 2,
    exp: "When the separator is absent, partition() returns (original_string, '', '')."
  },
  {
    q: "4. Predict the output of print(\"Zebra\" < \"apple\", \"10\" < \"2\"):",
    options: ["False False", "True True", "False True", "True False"],
    correct: 1,
    exp: "'Z'(90) < 'a'(97) is True, and '1'(49) < '2'(50) is True!"
  }
];

export default function Topic12() {
  const [checked, setChecked] = useState(() => {
    try {
      const saved = localStorage.getItem("cbse11_cs083_005_001_checklist");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem("cbse11_cs083_005_001_checklist", JSON.stringify(checked));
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
    a.download = "CBSE_Class11_CS_083_Python_Strings_Revision_Sheet.txt";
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
              Module 005_001 · Topic 12
            </span>
            <span className="px-3 py-1 bg-sky-500/15 text-sky-300 border border-sky-500/30 text-xs font-bold rounded-full">
              Downloadable Documents &amp; A4 Revision Hub
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Downloadable Documents &amp; Master Python Strings Cheat Sheet
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-4xl">
            Download consolidated Class XI (083) Python Strings study notes, print the A4 quick-reference formula card, and check off every CBSE board concept before your unit test.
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
                CBSE Class 11 String Mastery Checklist ({completedCount}/{MASTER_CHECKLIST.length} Ready)
              </h2>
              <p className="text-xs text-slate-400">Progress is automatically saved in your browser.</p>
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

        {/* ALL-IN-ONE METHOD REFERENCE TABLE */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <BookOpen size={19} className="text-sky-400" /> Quick Reference: Prescribed Python String Methods &amp; Edge Cases
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 font-mono">
                <tr>
                  <th className="px-3 py-2.5 border-b border-slate-800">Category</th>
                  <th className="px-3 py-2.5 border-b border-slate-800">Method Signature</th>
                  <th className="px-3 py-2.5 border-b border-slate-800">Key Behaviour / Edge Case</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {[
                  ["Case", "upper(), lower(), swapcase()", "Returns new string; digits/symbols stay untouched"],
                  ["Case", "capitalize(), title()", "capitalize() lowercases after idx 0; title() breaks at non-alpha (e.g. ' )"],
                  ["Search", "find(sub, [s, e]), rfind(sub, [s, e])", "Returns lowest / highest positive index, or -1 if absent"],
                  ["Search", "index(sub, [s, e]), count(sub, [s, e])", "index() raises ValueError if missing; count() is non-overlapping"],
                  ["Prefix/Suffix", "startswith(pre), endswith(suf)", "Returns bool; supports tuple like endswith(('.py', '.txt'))"],
                  ["Classify", "isalnum(), isalpha(), isdigit(), isspace()", "False for empty ''; 'a b'.isalpha() is False; '12.5'.isdigit() is False"],
                  ["Classify", "islower(), isupper(), istitle()", "Requires at least 1 cased letter ('123'.isupper() is False)"],
                  ["Clean/Split", "strip([chars]), lstrip(), rstrip()", "Peels any character inside chars set from ends"],
                  ["Split/Join", "split(), split(' '), partition(sep), sep.join(seq)", "split() collapses spaces; partition() returns 3-tuple; join() requires str items"]
                ].map(([cat, sig, desc], i) => (
                  <tr key={i} className="bg-slate-900/40">
                    <td className="px-3 py-2 font-semibold text-amber-300">{cat}</td>
                    <td className="px-3 py-2 font-mono text-sky-300 font-bold">{sig}</td>
                    <td className="px-3 py-2 text-slate-300">{desc}</td>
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
            All-In-One Exam Revision Python Script
          </div>
          <PythonCodeBlock
            title="master_strings_revision.py"
            code={`s = "  CBSE Python 083  "
clean = s.strip()                  # "CBSE Python 083"
words = clean.split()              # ['CBSE', 'Python', '083']
print("Reversed:", clean[::-1])    # "380 nohtyP ESBC"
print("Joined  :", "-".join(words))
print("Find 'Py':", clean.find("Py"), "| Count 'S':", clean.count("S"))
print("Format  :", f"{words[0]} -> {len(clean)} chars")`}
          />
        </div>

        {/* RAPID 4-QUESTION DIAGNOSTIC CHECK */}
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
                <div className="text-sm font-semibold text-white font-mono">{item.q}</div>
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
            Printable Complete String Cheat Sheet (Coder &amp; AccoTax Branded Printout)
          </div>
          <PlainTextPrint
            content={MASTER_CHEATSHEET_TXT}
            title="CBSE_Class11_CS_083_Strings_Master_Notes"
            buttonText="Print Branded Master Sheet"
          />
        </div>

      </div>
    </div>
  );
}
