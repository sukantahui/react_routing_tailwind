import React, { useState } from "react";
import { HelpCircle, Eye, EyeOff, FileText } from "lucide-react";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import PythonFileLoader from "../../../../../common/PythonFileLoader";
import questions from "./topic5_files/topic5_questions";
import noteText from "./topic5_files/topic5_note.txt?raw";
import pythonCode from "./topic5_files/cbse_seek_tell_output_lab.py?raw";

const DRY_RUNS = [
  {
    q: '1. File "alpha.txt" stores "ABCDEFGH". Predict output:\nf = open("alpha.txt", "r")\nf.seek(3)\nprint(f.read(2), f.tell())',
    a: 'DE 5\nExplanation: seek(3) lands on index 3 ("D"). Reading 2 chars gives "DE" and advances pointer to 3 + 2 = 5.',
  },
  {
    q: '2. Binary file "bin.dat" stores b"0123456789". Predict output:\nf = open("bin.dat", "rb")\nf.seek(-4, 2)\nprint(f.read(3))',
    a: 'b\'678\'\nExplanation: Length = 10. 10 - 4 = byte 6 ("6"). Reading 3 bytes returns b\'678\'.',
  },
  {
    q: '3. Binary file "msg.dat" stores b"PYTHON3". Predict output:\nf = open("msg.dat", "rb")\nf.read(5)\nf.seek(-3, 1)\nprint(f.tell(), f.read(2))',
    a: '2 b\'TH\'\nExplanation: read(5) puts cursor at 5. seek(-3, 1) jumps 5 - 3 = 2. f.tell() is 2; f.read(2) reads indices 2,3 = b\'TH\'.',
  },
  {
    q: '4. File "greet.txt" contains "HI" (2 bytes). What prints?\nf = open("greet.txt", "a+")\nprint(f.tell())\nf.seek(0)\nprint(f.read())',
    a: '2\nHI\nExplanation: In "a+" mode cursor starts at EOF (2). Then f.seek(0) rewinds cursor to read "HI".',
  },
];

export default function Topic5() {
  const [revealed, setRevealed] = useState({});

  const toggle = (idx) => setRevealed((p) => ({ ...p, [idx]: !p[idx] }));

  return (
    <div className="dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="bg-gradient-to-r from-slate-950 via-indigo-950/40 to-slate-950 border border-indigo-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <span className="px-3 py-1 bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 text-xs font-semibold rounded-full uppercase tracking-wider">
            Dynamic File Handling · Topic 5
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-3">
            CBSE Board Exam Practice: Output Tracing &amp; Master Cheat Sheet
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-3xl leading-relaxed">
            Test your <code>tell()</code> and <code>seek()</code> tracing speed with classic CBSE 1-mark and 2-mark dry-run challenges. Click <strong>Show Answer</strong> to check your trace!
          </p>
        </div>

        {/* Interactive Reveal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {DRY_RUNS.map((item, idx) => (
            <div key={idx} className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3">
              <pre className="bg-slate-900 p-3 rounded-xl font-mono text-xs text-sky-300 whitespace-pre-wrap leading-relaxed">
                {item.q}
              </pre>
              <button
                onClick={() => toggle(idx)}
                className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                {revealed[idx] ? <EyeOff size={13} /> : <Eye size={13} />}
                <span>{revealed[idx] ? "Hide Answer" : "Show Answer"}</span>
              </button>
              {revealed[idx] && (
                <pre className="bg-emerald-950/30 border border-emerald-500/30 p-3 rounded-xl font-mono text-xs text-emerald-200 whitespace-pre-wrap leading-relaxed">
                  {item.a}
                </pre>
              )}
            </div>
          ))}
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <FileText size={18} className="text-indigo-400" /> Complete Tracing Verification Script
          </h3>
          <PythonFileLoader fileModule={pythonCode} title="cbse_seek_tell_output_lab.py" highlightLines={[7, 8, 9, 10, 11, 13]} />
        </div>

        <div className="bg-sky-950/20 border border-sky-500/30 rounded-2xl p-5 flex items-start gap-3 text-xs text-slate-300">
          <HelpCircle size={18} className="text-sky-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-sky-300 block mb-1">Exam Tip:</strong>
            Draw small numbered boxes (`0, 1, 2, ...`) in rough work when tracing <code>seek()</code>/<code>tell()</code>! Never forget that spaces and <code>\n</code> also occupy byte positions.
          </div>
        </div>

        <FAQTemplate title="Board Exam Output Quiz – tell() & seek()" questions={questions} />
        <PlainTextPrint content={noteText} title="Master Cheat Sheet – tell() & seek()" downloadFileName="topic5_master_cheat_sheet.txt" />
        <Teacher note="Master these dry-run questions and binary in-place updates (pos = f.tell() before pickle.load()) — you'll score full marks effortlessly in File Handling! — Sukanta Hui" />
      </div>
    </div>
  );
}
